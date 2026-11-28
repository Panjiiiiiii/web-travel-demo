import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Carter mobil plus sopir dari Malang – Maju Jaya Tour & Travel";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOg({ eyebrow: "Carter mobil + sopir", title: "Innova, Hiace & Elf Long untuk Rombongan", footer: "Mulai Rp 900.000/hari · Termasuk BBM" });
}
