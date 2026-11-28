/**
 * Formats a number as Indonesian Rupiah, e.g. 150000 -> "Rp 150.000,00".
 * Implemented manually (not Intl) so output is identical on every runtime
 * and uses a normal space after "Rp".
 */
export function formatRupiah(value: number): string {
  const [int, dec = "00"] = Math.abs(value).toFixed(2).split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${value < 0 ? "-" : ""}Rp ${grouped},${dec}`;
}

const MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

/** "2026-12-12" -> "12 Desember 2026" (timezone-independent). */
export function formatTanggal(isoDate: string): string {
  const [y, m, d] = isoDate.slice(0, 10).split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** Formats a date range such as "12–13 Desember 2026". */
export function formatRentangTanggal(start: string, end?: string): string {
  if (!end || end === start) return formatTanggal(start);
  const [ys, ms, ds] = start.split("-").map(Number);
  const [ye, me, de] = end.split("-").map(Number);
  if (ys === ye && ms === me) return `${ds}–${de} ${MONTHS[me - 1]} ${ye}`;
  return `${formatTanggal(start)} – ${formatTanggal(end)}`;
}
