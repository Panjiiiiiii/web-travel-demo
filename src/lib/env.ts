/** Central place for public env vars (inlined at build time). */

const FALLBACK_SITE_URL = "http://localhost:3000";
// DUMMY placeholder number. The real number is set only via NEXT_PUBLIC_WA_NUMBER on Vercel.
const FALLBACK_WA_NUMBER = "6281200000000";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || FALLBACK_SITE_URL).replace(/\/+$/, "");

export const WA_NUMBER = (process.env.NEXT_PUBLIC_WA_NUMBER || FALLBACK_WA_NUMBER).replace(/\D/g, "");

/** Indexing is OFF unless explicitly set to "true" (demo site with fake data). */
export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
