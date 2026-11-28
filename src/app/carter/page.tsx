import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink } from "@/components/Button";
import { PostCard } from "@/components/Cards";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Section } from "@/components/Section";
import { CheckIcon, SeatIcon, WhatsAppIcon } from "@/components/icons";
import { getPost } from "@/data/posts";
import { routes, routeName } from "@/data/routes";
import { charterExcludes, charterIncludes, vehicles } from "@/data/vehicles";
import { formatRupiah } from "@/lib/format";
import { offer, serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { waLink } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Carter Mobil + Sopir Malang",
  description:
    "Sewa mobil carter plus sopir dari Malang: Innova Reborn 6 kursi, Hiace Commuter 14 kursi, Isuzu Elf Long 19 kursi. Mulai Rp 900.000 per hari, termasuk BBM.",
  path: "/carter",
});

const charterFaqs = [
  { q: "Berapa lama durasi sewa per hari?", a: "Satu hari pemakaian dihitung 12 jam. Kelebihan jam dikenakan biaya overtime 10% dari harga harian per jam." },
  { q: "Apakah bisa carter untuk perjalanan luar kota menginap?", a: "Bisa. Biaya makan dan penginapan sopir ditanggung penyewa atau bisa dimasukkan ke paket sesuai kesepakatan." },
  { q: "Berapa uang muka yang perlu dibayar?", a: "Uang muka 30% saat konfirmasi pesanan, pelunasan dilakukan pada hari keberangkatan." },
];

export default function CarterPage() {
  const guide = getPost("panduan-sewa-mobil-carter-rombongan-malang");
  return (
    <>
      <Breadcrumbs items={[{ name: "Beranda", path: "/" }, { name: "Carter Mobil", path: "/carter" }]} />
      <JsonLd
        data={serviceSchema({
          name: "Carter Mobil dengan Sopir dari Malang",
          description: "Sewa mobil plus sopir harian untuk keluarga dan rombongan, berangkat dari Malang ke seluruh Jawa Timur.",
          serviceType: "Sewa mobil dengan sopir (carter)",
          path: "/carter",
          offers: vehicles.map((v) =>
            offer({ name: `Carter ${v.name} (${v.seats} kursi)`, price: v.pricePerDay, path: "/carter", unitText: "per hari" }),
          ),
        })}
      />

      <header className="mx-auto max-w-6xl px-4 pt-4 pb-2">
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">Carter Mobil + Sopir dari Malang</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          Satu mobil khusus untuk Anda dan rombongan. Rute, jam berangkat, dan tempat singgah bebas diatur, sopir berpengalaman
          siap mengantar ke seluruh Jawa Timur.
        </p>
      </header>

      <Section id="armada" title="Pilihan Armada dan Harga per Hari">
        <ul className="grid gap-5 md:grid-cols-3">
          {vehicles.map((v, i) => (
            <li key={v.slug} className="flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-white shadow-sm ring-1 ring-black/5">
              <PlaceholderImage
                alt={`${v.name}, mobil carter ${v.seats} kursi`}
                label={v.imageLabel}
                tone="dusk"
                priority={i === 0}
                sizes="(min-width: 768px) 360px, 100vw"
                className="rounded-none"
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-bold">{v.name}</h3>
                <p className="mt-1 inline-flex items-center gap-1.5 font-medium">
                  <SeatIcon /> {v.seats} kursi penumpang
                </p>
                <p className="mt-2 text-sm text-muted">Cocok untuk: {v.bestFor}</p>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {v.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <CheckIcon className="size-4 shrink-0 text-wa" /> {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-2xl font-bold">
                  {formatRupiah(v.pricePerDay)} <span className="text-sm font-normal text-muted">/hari</span>
                </p>
                <ButtonLink
                  href={waLink(`Halo Maju Jaya, saya ingin carter ${v.name} (${v.seats} kursi). Tanggal: ..., tujuan: ..., jumlah hari: ...`)}
                  external
                  variant="whatsapp"
                  className="mt-4 w-full"
                >
                  <WhatsAppIcon /> Carter {v.name.replace("Toyota ", "").replace("Isuzu ", "")}
                </ButtonLink>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="ketentuan" title="Yang Termasuk dan Tidak Termasuk">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-black/5">
            <h3 className="font-bold">Sudah termasuk</h3>
            <ul className="mt-3 space-y-2">
              {charterIncludes.map((x) => (
                <li key={x} className="flex gap-2"><CheckIcon className="size-5 shrink-0 text-wa" /> {x}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-black/5">
            <h3 className="font-bold">Belum termasuk</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {charterExcludes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="tujuan-populer" title="Tujuan Carter Populer">
        <p className="text-muted">
          Selain wisata dalam kota Malang dan Batu, pelanggan sering mencarter mobil ke kota-kota rute reguler kami:
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {routes.map((r) => (
            <li key={r.slug}>
              <Link href={`/travel-reguler/${r.slug}`} className="inline-flex min-h-[48px] items-center rounded-full bg-white px-4 font-medium ring-1 ring-black/10 hover:bg-cream-deep">
                {routeName(r)}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="faq" title="FAQ Carter Mobil">
        <FaqList faqs={charterFaqs} />
      </Section>

      {guide ? (
        <Section id="panduan" title="Baca Juga">
          <div className="max-w-md">
            <PostCard post={guide} />
          </div>
        </Section>
      ) : null}

      <CtaBanner title="Butuh mobil untuk rombongan?" message="Halo Maju Jaya, saya ingin tanya harga carter mobil untuk rombongan." />
    </>
  );
}
