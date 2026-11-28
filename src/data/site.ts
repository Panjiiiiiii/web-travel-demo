import { WA_NUMBER } from "@/lib/env";

/**
 * Business profile.
 * DUMMY: address, phone and coordinates below are FAKE demo data.
 * Replace with the real business details before going live.
 */
export const site = {
  name: "Maju Jaya Tour & Travel",
  shortName: "Maju Jaya",
  tagline: "Travel antar kota Malang, door to door, aman dan tepat waktu",
  description:
    "Travel reguler door to door dari Malang ke Blitar, Madiun, Pacitan, dan Banyuwangi, sewa mobil carter plus sopir, serta open trip wisata Jawa Timur.",
  // DUMMY address (deliberately fictional street name)
  address: {
    street: "Jl. Contoh Raya No. 123",
    locality: "Kota Malang",
    district: "Lowokwaru",
    region: "Jawa Timur",
    postalCode: "65141",
    country: "ID",
  },
  // DUMMY phone: comes from NEXT_PUBLIC_WA_NUMBER, falls back to a placeholder
  phone: `+${WA_NUMBER}`,
  // DUMMY email
  email: "halo@contoh-majujaya.id",
  hours: { opens: "07:00", closes: "21:00", label: "Setiap hari, 07.00–21.00 WIB" },
  areaServed: ["Malang", "Batu", "Blitar", "Madiun", "Pacitan", "Banyuwangi", "Jawa Timur"],
  priceRange: "Rp 150.000 – Rp 1.700.000",
  foundingYear: 2016, // DUMMY
} as const;

export const navItems = [
  { href: "/", label: "Beranda" },
  { href: "/travel-reguler", label: "Travel Reguler" },
  { href: "/carter", label: "Carter Mobil" },
  { href: "/open-trip", label: "Open Trip" },
  { href: "/blog", label: "Blog" },
  { href: "/kontak", label: "Kontak" },
] as const;

/** Fixed build date used for sitemap lastModified (keeps builds deterministic). */
export const CONTENT_UPDATED_AT = "2026-11-28";
