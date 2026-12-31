// A tiny Chrome DevTools Protocol driver, so the browser tests need no
// dependencies beyond a local Chrome.

import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const BASE = process.env.BASE ?? "http://localhost:4317";
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function launch() {
  const dir = mkdtempSync(join(tmpdir(), "sheetutils-"));
  const profile = join(dir, "profile");
  // Port 0 lets Chrome pick a free port, which it writes to a file in the
  // profile. A fixed port can collide with another automated browser on the
  // same machine, and the test would then drive that browser instead.
  const chrome = spawn(CHROME, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--remote-debugging-port=0",
    `--user-data-dir=${profile}`,
    "--window-size=1440,1100",
    "about:blank",
  ]);

  let target;
  for (let i = 0; i < 80 && !target; i++) {
    try {
      const port = readFileSync(join(profile, "DevToolsActivePort"), "utf8").split("\n")[0];
      const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      target = targets.find((t) => t.type === "page");
    } catch {}
    if (!target) await sleep(200);
  }
  if (!target) throw new Error("Chrome did not start");

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let seq = 0;
  const pending = new Map();
  const errors = [];
  ws.onmessage = (m) => {
    const msg = JSON.parse(m.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    } else if (msg.method === "Runtime.exceptionThrown") {
      errors.push(msg.params.exceptionDetails.exception?.description ?? msg.params.exceptionDetails.text);
    } else if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
      errors.push(msg.params.args.map((a) => a.value ?? a.description).join(" "));
    }
  };
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++seq;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });

  await send("Runtime.enable");
  await send("Page.enable");
  await send("DOM.enable");

  const js = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? "eval failed");
    return r.result.value;
  };
  const text = () => js("document.querySelector('main')?.innerText ?? ''");

  async function waitFor(needle, timeout = 30_000) {
    const start = Date.now();
    for (;;) {
      const t = await text();
      if (needle instanceof RegExp ? needle.test(t) : t.includes(needle)) return t;
      if (Date.now() - start > timeout) {
        throw new Error(`Timed out waiting for ${needle}\n--- page text ---\n${t.slice(0, 1800)}`);
      }
      await sleep(120);
    }
  }

  async function open(path, ready = /\S/) {
    await send("Page.navigate", { url: BASE + path });
    await sleep(150);
    await waitFor(ready);
    await js("new Promise(r => requestIdleCallback(r, { timeout: 1500 }))");
    await sleep(350); // let React hydrate before interacting
  }

  async function setFiles(files, nth = 0) {
    const { root } = await send("DOM.getDocument");
    const { nodeIds } = await send("DOM.querySelectorAll", { nodeId: root.nodeId, selector: "main input[type=file]" });
    await send("DOM.setFileInputFiles", { nodeId: nodeIds[nth], files });
  }

  // Retries briefly: buttons swap their label while a tool is busy.
  async function click(label) {
    const attempt = () =>
      js(`(() => {
        const want = ${JSON.stringify(label)};
        const all = [...document.querySelectorAll('main button, main label')];
        const el = all.find((b) => b.innerText.trim() === want) ?? all.find((b) => b.innerText.includes(want));
        if (!el || el.disabled) return false;
        el.click();
        return true;
      })()`);
    for (let i = 0; i < 40; i++) {
      if (await attempt()) return;
      await sleep(100);
    }
    throw new Error(`nothing to click: ${label}\n--- page text ---\n${(await text()).slice(0, 1200)}`);
  }

  /** Set an <input> or <select> found by the text of its label. */
  const setField = (label, value) =>
    js(`(() => {
      const want = ${JSON.stringify(label)};
      const lab = [...document.querySelectorAll('main label')].find((l) => l.innerText.trim().toLowerCase().startsWith(want.toLowerCase()));
      if (!lab) throw new Error('no field: ' + want);
      const el = lab.querySelector('input, select');
      const proto = el.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
      Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, ${JSON.stringify(String(value))});
      el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
    })()`);

  async function screenshot(path, file, { width = 1440, height = 900, mobile = false, full = false } = {}) {
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: mobile ? 2 : 1, mobile });
    await open(path);
    const overflow = await js("document.documentElement.scrollWidth - document.documentElement.clientWidth");
    const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: full });
    writeFileSync(file, Buffer.from(data, "base64"));
    await send("Emulation.clearDeviceMetricsOverride");
    return overflow;
  }

  const close = () => {
    ws.close();
    chrome.kill();
  };

  return { dir, send, js, text, waitFor, open, setFiles, click, setField, screenshot, errors, close };
}

export function fixtures(dir) {
  const write = (name, body) => {
    const path = join(dir, name);
    writeFileSync(path, body);
    return path;
  };
  const big = ["id,label,note"];
  for (let i = 1; i <= 300_000; i++) big.push(`${i},row ${i},"note, with comma ${i}"`);
  return {
    a: write("a.csv", "id,name,qty\n1,pen,5\n2,ink,1\n3,pad,9\n"),
    b: write("b.csv", "id,qty,name\n3,9,pad\n1,6,pen\n4,2,cap\n"),
    dupes: write("dupes.csv", "email,n\na@x.com,1\nA@x.com ,2\nb@x.com,3\na@x.com,4\n"),
    big: write("big.csv", big.join("\n") + "\n"),
  };
}
