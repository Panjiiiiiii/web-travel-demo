import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Open trip wisata dari Malang Desember 2026 – Maju Jaya Tour & Travel";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOg({ eyebrow: "Open trip Desember 2026", title: "Bromo, Pantai Pacitan & Kawah Ijen", footer: "Mulai Rp 350.000/orang · Kursi terbatas" });
}
