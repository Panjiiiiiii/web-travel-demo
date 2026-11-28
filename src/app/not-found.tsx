import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { routes, routeName } from "@/data/routes";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan",
  description: "Halaman yang Anda cari tidak tersedia. Lihat rute travel, carter mobil, atau open trip Maju Jaya Tour & Travel.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <p className="text-6xl font-extrabold text-dark/20" aria-hidden="true">404</p>
      <h1 className="mt-2 text-3xl font-bold">Waduh, halaman ini tidak ditemukan</h1>
      <p className="mt-3 text-muted">
        Mungkin tautannya salah ketik atau halamannya sudah dipindah. Jangan khawatir, perjalanan Anda tetap bisa dilanjutkan.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <ButtonLink href="/">Kembali ke Beranda</ButtonLink>
        <ButtonLink href="/travel-reguler" variant="outline">Lihat Rute Travel</ButtonLink>
      </div>
      <h2 className="mt-12 text-lg font-semibold">Rute populer</h2>
      <ul className="mt-3 flex flex-wrap justify-center gap-2">
        {routes.map((r) => (
          <li key={r.slug}>
            <Link href={`/travel-reguler/${r.slug}`} className="inline-flex min-h-[48px] items-center rounded-full bg-white px-4 font-medium ring-1 ring-black/10 hover:bg-cream-deep">
              Travel {routeName(r)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
