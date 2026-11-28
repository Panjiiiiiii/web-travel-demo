import Link from "next/link";
import { navItems, site } from "@/data/site";
import { routes, routeName } from "@/data/routes";
import { formatPhoneDisplay } from "@/lib/whatsapp";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-auto bg-dark pb-24 text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo inverted />
          <p className="mt-4 max-w-sm text-cream/85">{site.tagline}.</p>
          {/* DUMMY contact details */}
          <address className="mt-4 not-italic leading-relaxed text-cream/85">
            {site.address.street}, {site.address.district}, {site.address.locality}, {site.address.region} {site.address.postalCode}
            <br />
            WhatsApp: {formatPhoneDisplay()}
            <br />
            {site.hours.label}
          </address>
        </div>
        <div>
          <p className="font-semibold">Rute Travel</p>
          <ul className="mt-3 space-y-1">
            {routes.map((r) => (
              <li key={r.slug}>
                <Link href={`/travel-reguler/${r.slug}`} className="inline-flex min-h-[44px] items-center text-cream/85 hover:text-white hover:underline">
                  Travel {routeName(r)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold">Menu</p>
          <ul className="mt-3 space-y-1">
            {navItems.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-flex min-h-[44px] items-center text-cream/85 hover:text-white hover:underline">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-cream/80">
          © 2026 {site.name}. Situs demo: alamat, nomor telepon, testimoni, dan jadwal adalah data contoh.
        </p>
      </div>
    </footer>
  );
}
