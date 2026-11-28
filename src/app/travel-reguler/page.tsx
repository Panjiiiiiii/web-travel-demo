import { BookingForm } from "@/components/BookingForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RouteCard } from "@/components/Cards";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { homeFaqs } from "@/data/faqs";
import { routes, routeName } from "@/data/routes";
import { formatRupiah } from "@/lib/format";
import { routeOptions } from "@/lib/routeOptions";
import { offer, serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Travel Reguler dari Malang",
  description:
    "Jadwal dan harga travel reguler door to door dari Malang ke Blitar, Madiun, Pacitan, dan Banyuwangi mulai Rp 150.000. Pesan kursi langsung lewat WhatsApp.",
  path: "/travel-reguler",
});

export default function TravelRegulerPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Beranda", path: "/" }, { name: "Travel Reguler", path: "/travel-reguler" }]} />
      <JsonLd
        data={serviceSchema({
          name: "Travel Reguler Door to Door dari Malang",
          description: "Layanan travel antar kota berbagi kursi dengan penjemputan dan pengantaran sampai alamat.",
          serviceType: "Travel antar kota (shuttle door to door)",
          path: "/travel-reguler",
          offers: routes.map((r) =>
            offer({ name: `Travel ${routeName(r)}`, price: r.pricePerPerson, path: `/travel-reguler/${r.slug}`, unitText: "per orang" }),
          ),
        })}
      />

      <header className="mx-auto max-w-6xl px-4 pt-4 pb-2">
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">Travel Reguler Door to Door dari Malang</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          Berangkat setiap hari ke 4 kota tujuan di Jawa Timur. Anda cukup menunggu di rumah: sopir menjemput, lalu mengantar
          sampai alamat tujuan.
        </p>
      </header>

      <Section id="daftar-rute" title="Pilih Rute Perjalanan">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {routes.map((r) => (
            <RouteCard key={r.slug} route={r} />
          ))}
        </div>
        <div className="mt-8 overflow-x-auto rounded-[var(--radius-card)] bg-white ring-1 ring-black/5">
          <table className="w-full min-w-[520px] text-left">
            <caption className="sr-only">Ringkasan harga dan jadwal travel reguler</caption>
            <thead className="bg-cream-deep/60 text-sm">
              <tr>
                <th scope="col" className="px-4 py-3">Rute</th>
                <th scope="col" className="px-4 py-3">Durasi</th>
                <th scope="col" className="px-4 py-3">Jam berangkat (WIB)</th>
                <th scope="col" className="px-4 py-3">Harga/orang</th>
              </tr>
            </thead>
            <tbody>
              {routes.map((r) => (
                <tr key={r.slug} className="border-t border-cream">
                  <th scope="row" className="px-4 py-3 font-semibold">{routeName(r)}</th>
                  <td className="px-4 py-3">{r.duration}</td>
                  <td className="px-4 py-3">{r.departures.join(", ")}</td>
                  <td className="px-4 py-3 font-semibold whitespace-nowrap">{formatRupiah(r.pricePerPerson)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="pesan-kursi" title="Pesan Kursi" intro="Isi data di bawah ini. Pesanan akan terkirim ke WhatsApp admin, lalu kami konfirmasi ketersediaan kursi.">
        <BookingForm routes={routeOptions} />
      </Section>

      <Section id="faq" title="Pertanyaan Seputar Travel Reguler">
        <FaqList faqs={homeFaqs} />
      </Section>
    </>
  );
}
