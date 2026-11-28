import { ImageResponse } from "next/og";

/** Static 512x512 PNG logo at /logo.png (used by JSON-LD `logo`). Placeholder "MJ" mark. */
export async function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#FF5722", borderRadius: 96 }}>
        <div style={{ fontSize: 260, fontWeight: 800, color: "#303841", letterSpacing: -10 }}>MJ</div>
      </div>
    ),
    { width: 512, height: 512 },
  );
}
