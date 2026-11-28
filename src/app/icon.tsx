import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: placeholder "MJ" square. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#FF5722", borderRadius: 14 }}>
        <div style={{ fontSize: 34, fontWeight: 800, color: "#303841" }}>MJ</div>
      </div>
    ),
    size,
  );
}
