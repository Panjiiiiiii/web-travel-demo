import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TripCard } from "@/components/Cards";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { trips } from "@/data/trips";
import { offer, serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Open Trip dari Malang 2026",
  description:
    "Jadwal open trip dari Malang Desember 2026: Pantai Pacitan 2H1M, Bromo Sunrise 1 hari, dan Kawah Ijen Banyuwangi 2H1M. Mulai Rp 350.000, kursi terbatas.",
  path: "/open-trip",
});

export default function OpenTripPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Beranda", path: "/" }, { name: "Open Trip", path: "/open-trip" }]} />
      <JsonLd
        data={serviceSchema({
          name: "Open Trip Wisata dari Malang",
          description: "Paket wisata bersama ke Bromo, Pantai Pacitan, dan Kawah Ijen dengan transport, tiket, dan pemandu.",
          serviceType: "Open trip wisata",
          path: "/open-trip",
          offers: trips.map((t) =>
            offer({
              name: t.name,
              price: t.pricePerPerson,
              path: `/open-trip/${t.slug}`,
              unitText: "per orang",
              availability: t.seatsLeft === 0 ? "SoldOut" : t.seatsLeft <= 5 ? "LimitedAvailability" : "InStock",
            }),
          ),
        })}
      />
      <header className="mx-auto max-w-6xl px-4 pt-4 pb-2">
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">Open Trip Wisata dari Malang</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          Ikut rombongan wisata bersama peserta lain. Transport, tiket masuk, dan pemandu sudah termasuk, Anda tinggal
          datang ke titik kumpul.
        </p>
      </header>
      <Section id="jadwal-trip" title="Jadwal Open Trip Desember 2026">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {trips.map((t) => (
            <TripCard key={t.slug} trip={t} />
          ))}
        </div>
      </Section>
      <Section id="cara-daftar" title="Cara Daftar Open Trip">
        <ol className="grid gap-4 md:grid-cols-3">
          {[
            ["Pilih trip", "Buka detail trip, cek tanggal, itinerary, dan sisa kursi."],
            ["Chat admin", "Tekan tombol daftar untuk mengirim data peserta lewat WhatsApp."],
            ["Bayar DP", "Kursi terkunci setelah DP 50% diterima, pelunasan H-3 sebelum berangkat."],
          ].map(([t, d], i) => (
            <li key={t} className="rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-black/5">
              <span className="grid size-10 place-items-center rounded-full bg-dark font-bold text-white">{i + 1}</span>
              <h3 className="mt-3 font-bold">{t}</h3>
              <p className="mt-1 text-muted">{d}</p>
            </li>
          ))}
        </ol>
      </Section>
      <CtaBanner title="Mau trip ke tempat lain?" text="Untuk rombongan sendiri, kami bisa buatkan private trip dengan tujuan dan tanggal pilihan Anda." message="Halo Maju Jaya, saya ingin tanya private trip untuk rombongan." />
    </>
  );
}
