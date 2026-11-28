import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink } from "@/components/Button";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Section } from "@/components/Section";
import { ClockIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { DEFAULT_WA_MESSAGE, formatPhoneDisplay, waLink } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Kontak & Alamat Kantor",
  description:
    "Hubungi Maju Jaya Tour & Travel di Kota Malang lewat WhatsApp. Layanan setiap hari pukul 07.00–21.00 WIB untuk pesan travel, carter mobil, dan open trip.",
  path: "/kontak",
});

export default function KontakPage() {
  const fullAddress = `${site.address.street}, ${site.address.district}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}`;
  return (
    <>
      <Breadcrumbs items={[{ name: "Beranda", path: "/" }, { name: "Kontak", path: "/kontak" }]} />
      <header className="mx-auto max-w-6xl px-4 pt-4 pb-2">
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">Hubungi Maju Jaya Tour &amp; Travel</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          Cara tercepat memesan adalah lewat WhatsApp. Admin kami membalas setiap hari pada jam layanan.
        </p>
      </header>

      <Section id="info-kontak" title="Informasi Kontak">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            {/* DUMMY: address and phone are fake demo data */}
            <div className="rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-black/5">
              <h3 className="flex items-center gap-2 font-bold"><PinIcon /> Alamat kantor</h3>
              <address className="mt-2 not-italic leading-relaxed text-muted">{fullAddress}</address>
            </div>
            <div className="rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-black/5">
              <h3 className="flex items-center gap-2 font-bold"><ClockIcon /> Jam layanan</h3>
              <p className="mt-2 text-muted">{site.hours.label}</p>
              <p className="text-sm text-muted">Termasuk hari Minggu dan hari libur nasional.</p>
            </div>
            <div className="rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-black/5">
              <h3 className="flex items-center gap-2 font-bold"><WhatsAppIcon className="size-5" /> WhatsApp</h3>
              <p className="mt-2 text-muted">{formatPhoneDisplay()}</p>
              <ButtonLink href={waLink(DEFAULT_WA_MESSAGE)} external variant="whatsapp" className="mt-4 w-full">
                <WhatsAppIcon /> Chat WhatsApp Sekarang
              </ButtonLink>
            </div>
          </div>
          <div>
            {/* Map placeholder: replace with a static map image or a lazy-loaded embed later */}
            <PlaceholderImage
              alt="Peta lokasi kantor Maju Jaya Tour & Travel di Kota Malang (placeholder)"
              label="Peta: lokasi kantor di Kota Malang"
              tone="forest"
              ratio="1/1"
              sizes="(min-width: 768px) 560px, 100vw"
            />
            <p className="mt-2 text-sm text-muted">Peta interaktif akan ditambahkan setelah alamat asli tersedia.</p>
          </div>
        </div>
      </Section>
    </>
  );
}
