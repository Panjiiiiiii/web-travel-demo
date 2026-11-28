import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

/** Shared branded OG image layout (1200x630) for all opengraph-image routes. */
export function renderOg({ eyebrow, title, footer }: { eyebrow: string; title: string; footer?: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#EFE8DD", padding: 64, color: "#303841" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 84, height: 84, borderRadius: 20, background: "#FF5722", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 800 }}>MJ</div>
          <div style={{ fontSize: 34, fontWeight: 700 }}>Maju Jaya Tour &amp; Travel</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#a83410", fontWeight: 700 }}>{eyebrow}</div>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.1, marginTop: 12, maxWidth: 1000 }}>{title}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28 }}>
          <div>{footer ?? "Door to door · Malang dan Jawa Timur"}</div>
          <div style={{ background: "#0B7A3E", color: "#fff", borderRadius: 999, padding: "12px 28px", fontWeight: 700 }}>Pesan via WhatsApp</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
