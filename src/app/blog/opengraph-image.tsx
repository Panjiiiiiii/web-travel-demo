import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Blog tips perjalanan – Maju Jaya Tour & Travel";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOg({ eyebrow: "Blog", title: "Tips Travel, Carter & Wisata Jawa Timur", footer: "Panduan praktis dari tim Maju Jaya" });
}
