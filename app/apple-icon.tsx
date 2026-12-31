import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Home-screen icon for phones and tablets: the four-cell mark on ink.
export default function Icon() {
  const cells = ["#fcf9f3", "#e8a98c", "#f5e0a8", "#fcf9f3"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1b1712" }}>
        <div style={{ display: "flex", flexWrap: "wrap", width: 116, height: 116 }}>
          {cells.map((c, i) => (
            <div key={i} style={{ width: 50, height: 50, margin: 4, borderRadius: 12, background: c }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
