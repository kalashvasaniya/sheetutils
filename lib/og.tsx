import { ImageResponse } from "next/og";
import { site } from "./site.ts";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const INK = "#1b1712";
const TAN = "#a89a82";
const TILE: Record<string, string> = {
  csv: "#f5e0a8",
  xlsx: "#cfd3ae",
  json: "#dfe5e3",
  tsv: "#eadfcb",
  md: "#e8a98c",
  html: "#edb9a3",
  sql: "#e3e4d0",
  xml: "#fcf9f3",
};
const STAGE = ["#e3e4d0", "#dfe5e3", "#f5e0a8", "#efd0c0"];

/** A file drawn as a small document: two text lines and its extension. */
function Tile({ ext, x, y, rotate, scale = 1 }: { ext: string; x: number; y: number; rotate: number; scale?: number }) {
  const w = 132 * scale;
  const h = 168 * scale;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 18 * scale,
        borderRadius: 22 * scale,
        background: TILE[ext] ?? "#efe7da",
        border: "2px solid rgba(27,23,18,0.14)",
        boxShadow: "0 18px 40px -18px rgba(86,76,66,0.55)",
        transform: `rotate(${rotate}deg)`,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ width: "100%", height: 7 * scale, borderRadius: 4, background: "rgba(27,23,18,0.26)" }} />
        <div style={{ width: "62%", height: 7 * scale, borderRadius: 4, background: "rgba(27,23,18,0.26)", marginTop: 9 * scale }} />
      </div>
      <div style={{ display: "flex", justifyContent: "center", fontSize: 30 * scale, fontWeight: 700, color: INK, letterSpacing: -0.5 }}>
        {ext.toUpperCase()}
      </div>
    </div>
  );
}

/**
 * The social card shared by every page: brand and label on top, a two-tone
 * headline, the promises underneath, and a stage of file tiles on the right.
 * With two files the stage shows one turning into the other.
 */
export function ogImage({
  title,
  tag,
  chips = [],
  files = ["csv", "xlsx", "json"],
  tone = 0,
}: {
  title: [string, string];
  tag: string;
  chips?: string[];
  files?: string[];
  tone?: number;
}) {
  const length = title[0].length + title[1].length;
  const size = length > 62 ? 54 : length > 46 ? 62 : length > 32 ? 74 : 88;
  const lines = Array.from({ length: 9 }, (_, i) => i);
  const pair = files.length === 2;
  // Keep the promises on one line: drop the last one when they run long.
  const shown = chips.slice(0, 3).join("").length > 44 ? chips.slice(0, 2) : chips.slice(0, 3);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f5efe4", fontFamily: "sans-serif" }}>
        {/* copy */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 760, padding: "60px 0 60px 68px" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", flexWrap: "wrap", width: 46, height: 46, marginRight: 14 }}>
              {[INK, TAN, TAN, INK].map((c, i) => (
                <div key={i} style={{ width: 20, height: 20, margin: 1.5, borderRadius: 6, background: c }} />
              ))}
            </div>
            <div style={{ display: "flex", fontSize: 38, color: INK, letterSpacing: -1.4 }}>{site.name}</div>
            <div
              style={{
                display: "flex",
                marginLeft: 22,
                padding: "9px 20px",
                borderRadius: 999,
                background: INK,
                color: "#fcf9f3",
                fontSize: 21,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              {tag}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", fontSize: size, lineHeight: 1.04, letterSpacing: -size / 20 }}>
            <div style={{ display: "flex", color: INK }}>{title[0]}</div>
            <div style={{ display: "flex", color: TAN }}>{title[1]}</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex" }}>
              {shown.map((chip) => (
                <div
                  key={chip}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    marginRight: 12,
                    padding: "9px 18px",
                    borderRadius: 999,
                    border: "2px solid #e3d9c8",
                    background: "#fcf9f3",
                    color: "#564c42",
                    fontSize: 22,
                    whiteSpace: "nowrap",
                  }}
                >
                  <div style={{ width: 12, height: 12, borderRadius: 6, background: "#6e7447", marginRight: 10 }} />
                  {chip}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", marginTop: 20, fontSize: 24, color: "#8c7f6e", letterSpacing: 0.5 }}>{site.domain}</div>
          </div>
        </div>

        {/* stage */}
        <div style={{ display: "flex", width: 440, padding: "52px 52px 52px 0" }}>
          <div
            style={{
              position: "relative",
              display: "flex",
              width: "100%",
              height: "100%",
              overflow: "hidden",
              borderRadius: 44,
              background: STAGE[tone % STAGE.length],
            }}
          >
            {lines.map((i) => (
              <div key={`v${i}`} style={{ position: "absolute", left: i * 66, top: 0, width: 2, height: "100%", background: "rgba(27,23,18,0.06)" }} />
            ))}
            {lines.map((i) => (
              <div key={`h${i}`} style={{ position: "absolute", left: 0, top: i * 60, width: "100%", height: 2, background: "rgba(27,23,18,0.06)" }} />
            ))}
            {pair ? (
              <>
                <Tile ext={files[0]} x={34} y={62} rotate={-9} />
                <Tile ext={files[1]} x={214} y={292} rotate={8} />
                <div
                  style={{
                    position: "absolute",
                    left: 150,
                    top: 220,
                    width: 86,
                    height: 86,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 43,
                    background: INK,
                    border: "6px solid #fcf9f3",
                  }}
                >
                  <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
                    <path d="M6 6l12 12M18 9v9H9" stroke="#fcf9f3" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </>
            ) : (
              <>
                <Tile ext={files[0]} x={12} y={196} rotate={-14} />
                <Tile ext={files[2] ?? files[0]} x={244} y={210} rotate={14} />
                <Tile ext={files[1] ?? files[0]} x={112} y={64} rotate={-1} scale={1.25} />
                <div
                  style={{
                    position: "absolute",
                    left: 158,
                    top: 398,
                    width: 72,
                    height: 72,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 36,
                    background: INK,
                    border: "6px solid #fcf9f3",
                  }}
                >
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                    <path d="M12 16V5M7 9l5-5 5 5M5 20h14" stroke="#fcf9f3" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
