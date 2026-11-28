import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { RouteCard, TripCard } from "@/components/Cards";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Section } from "@/components/Section";
import { CheckIcon, WhatsAppIcon } from "@/components/icons";
import { homeFaqs } from "@/data/faqs";
import { routes } from "@/data/routes";
import { site } from "@/data/site";
import { testimonials } from "@/data/testimonials";
import { trips } from "@/data/trips";
import { formatRupiah } from "@/lib/format";
import { travelAgencySchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { DEFAULT_WA_MESSAGE, waLink } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Travel Malang Antar Kota & Carter Mobil | Maju Jaya",
  description:
    "Travel door to door dari Malang ke Blitar, Madiun, Pacitan, Banyuwangi mulai Rp 150.000. Carter mobil plus sopir dan open trip Jawa Timur. Pesan via WhatsApp.",
  path: "/",
  absoluteTitle: true,
});

const services = [
  {
    title: "Travel Reguler",
    href: "/travel-reguler",
    text: "Berbagi kursi dengan penumpang lain, dijemput dan diantar sampai alamat. Hemat untuk perjalanan sendiri atau berdua.",
    price: `Mulai ${formatRupiah(150000)}/orang`,
    label: "Foto: penumpang naik mobil travel di depan rumah",
  },
  {
    title: "Carter Mobil + Sopir",
    href: "/carter",
    text: "Satu mobil khusus untuk keluarga atau rombongan. Pilih Innova, Hiace, atau Elf Long, jadwal dan rute bebas diatur.",
    price: `Mulai ${formatRupiah(900000)}/hari`,
    label: "Foto: armada Innova, Hiace, dan Elf berjajar",
  },
  {
    title: "Open Trip Wisata",
    href: "/open-trip",
    text: "Paket wisata bareng peserta lain ke Bromo, Pantai Pacitan, dan Kawah Ijen. Transport, tiket, dan pemandu sudah termasuk.",
    price: `Mulai ${formatRupiah(350000)}/orang`,
    label: "Foto: rombongan wisata di lautan pasir Bromo",
  },
];

const reasons = [
  { title: "Jemput & antar sampai alamat", text: "Tidak perlu ke terminal. Sopir datang ke rumah, kos, atau kantor Anda." },
  { title: "Harga jelas di depan", text: "Harga per orang sudah termasuk tol dan BBM. Tidak ada biaya tersembunyi." },
  { title: "Sopir berpengalaman", text: "Sopir tetap yang hafal jalur Jawa Timur, mengemudi tenang, dan sopan." },
  { title: "Armada bersih & ber-AC", text: "Mobil dicek rutin sebelum berangkat, kabin bersih, dan AC dingin." },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={travelAgencySchema()} />

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-6 px-4 pt-6 pb-10 md:grid-cols-2 md:gap-10 md:pt-12">
        <div>
          <p className="inline-flex rounded-full bg-white px-3 py-1 text-sm font-medium ring-1 ring-black/10">
            Door to door · {site.hours.label}
          </p>
          <h1 className="mt-4 text-[2rem] leading-tight font-extrabold tracking-tight md:text-5xl">
            Travel Malang ke Blitar, Madiun, Pacitan &amp; Banyuwangi
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Dijemput di rumah, diantar sampai tujuan. Sopir berpengalaman, mobil bersih ber-AC, dan harga mulai{" "}
            <strong className="text-dark">{formatRupiah(150000)}</strong> per orang.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/travel-reguler#pesan-kursi">Pesan Kursi</ButtonLink>
            <ButtonLink href={waLink(DEFAULT_WA_MESSAGE)} external variant="whatsapp">
              <WhatsAppIcon /> Chat WhatsApp
            </ButtonLink>
          </div>
        </div>
        <PlaceholderImage
          alt="Mobil travel Maju Jaya melaju di jalan raya Jawa Timur"
          label="Foto: mobil travel di jalan raya"
          ratio="4/3"
          priority
          sizes="(min-width: 768px) 560px, 100vw"
        />
      </section>

      <Section id="layanan" title="Layanan Kami" intro="Pilih cara bepergian yang paling pas untuk Anda, dari perjalanan sendiri sampai rombongan besar.">
        <ul className="grid gap-5 md:grid-cols-3">
          {services.map((s) => (
            <li key={s.href} className="relative flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-white shadow-sm ring-1 ring-black/5">
              <PlaceholderImage alt={s.title} label={s.label} tone="dusk" sizes="(min-width: 768px) 360px, 100vw" className="rounded-none" />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold">
                  <Link href={s.href} className="after:absolute after:inset-0">{s.title}</Link>
                </h3>
                <p className="mt-2 flex-1 text-muted">{s.text}</p>
                <p className="mt-4 font-semibold">{s.price}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="rute-populer" title="Rute Travel Populer dari Malang" intro="Jadwal berangkat setiap hari. Harga per orang, sudah termasuk jemput dan antar.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {routes.map((r) => (
            <RouteCard key={r.slug} route={r} />
          ))}
        </div>
      </Section>

      <Section id="alasan" title="Kenapa Pilih Maju Jaya?">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <li key={r.title} className="rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-black/5">
              <span className="grid size-10 place-items-center rounded-full bg-brand text-dark">
                <CheckIcon />
              </span>
              <h3 className="mt-3 font-bold">{r.title}</h3>
              <p className="mt-1 text-muted">{r.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="open-trip" title="Open Trip Desember 2026" intro="Liburan akhir tahun tanpa repot. Kursi terbatas, siapa cepat dia dapat.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {trips.map((t) => (
            <TripCard key={t.slug} trip={t} />
          ))}
        </div>
      </Section>

      <Section id="testimoni" title="Kata Penumpang Kami">
        <ul className="grid gap-4 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.name}>
              <figure className="h-full rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-black/5">
                <blockquote className="leading-relaxed">“{t.text}”</blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-semibold">{t.name}</span>
                  <span className="text-muted"> · {t.route}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="faq" title="Pertanyaan yang Sering Ditanyakan">
        <FaqList faqs={homeFaqs} />
      </Section>

      <CtaBanner />
    </>
  );
}
