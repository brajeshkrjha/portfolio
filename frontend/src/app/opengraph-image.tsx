import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const columns = Array.from({ length: 24 });
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b0f17", color: "#e9edf6", padding: 72 }}>
        <div style={{ display: "flex", fontSize: 34 }}>{`${site.name}, ${site.role}`}</div>
        <div style={{ display: "flex", fontSize: 82, lineHeight: 1.08, letterSpacing: -2, maxWidth: 980 }}>{site.headline}</div>
        <div style={{ display: "flex", gap: 12 }}>
          {columns.map((_, i) => (
            <div key={i} style={{ width: 32, height: 32, borderRadius: 4, background: i < 9 ? "#a394ff" : i < 14 ? "#6aa8ff" : "#45d6bd", ...(i < 9 && { transform: `translateY(${((i * 37) % 50) - 25}px) rotate(${i * 23}deg)` }) }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
