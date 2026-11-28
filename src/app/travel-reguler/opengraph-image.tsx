import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Travel reguler door to door dari Malang – Maju Jaya Tour & Travel";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOg({ eyebrow: "Travel reguler door to door", title: "Travel dari Malang ke 4 Kota Jawa Timur", footer: "Mulai Rp 150.000/orang · Berangkat setiap hari" });
}
