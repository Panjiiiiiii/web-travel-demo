import { WA_NUMBER } from "./env";

/** Builds a wa.me link with a prefilled, URL-encoded message. */
export function waLink(message: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WA_MESSAGE =
  "Halo Maju Jaya Tour & Travel, saya ingin bertanya tentang jadwal dan harga travel.";

/** "6281200000000" -> "+62 812-0000-0000" for display. */
export function formatPhoneDisplay(num: string = WA_NUMBER): string {
  const local = num.startsWith("62") ? num.slice(2) : num;
  const parts = [local.slice(0, 3), local.slice(3, 7), local.slice(7)].filter(Boolean);
  return `+62 ${parts.join("-")}`;
}
