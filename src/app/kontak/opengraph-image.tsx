import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Kontak Maju Jaya Tour & Travel";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOg({ eyebrow: "Kontak", title: "Hubungi Kami via WhatsApp", footer: "Setiap hari 07.00–21.00 WIB" });
}
