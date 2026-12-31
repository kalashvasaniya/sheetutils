import { site } from "@/lib/site";

// Search engines and AI answer engines are all welcome, and are named so the
// intent is explicit. The Content-Signal line states how the content may be
// used (see contentsignals.org): shown in search, used to answer questions,
// and used for training. Change a value to "no" to withdraw that permission.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
];

const SIGNAL = "Content-Signal: search=yes, ai-input=yes, ai-train=yes";

export function GET() {
  const body = [
    "User-agent: *",
    SIGNAL,
    "Allow: /",
    "",
    ...AI_CRAWLERS.map((bot) => `User-agent: ${bot}`),
    SIGNAL,
    "Allow: /",
    "",
    `Sitemap: ${site.url}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
