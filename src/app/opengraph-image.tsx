import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Maju Jaya Tour & Travel – travel antar kota door to door dari Malang";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOg({
    eyebrow: "Travel reguler · Carter mobil · Open trip",
    title: "Travel Malang ke Blitar, Madiun, Pacitan & Banyuwangi",
    footer: "Mulai Rp 150.000/orang · Door to door",
  });
}
