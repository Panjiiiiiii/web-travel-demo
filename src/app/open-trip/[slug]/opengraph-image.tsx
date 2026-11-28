import { getTrip, trips } from "@/data/trips";
import { formatRentangTanggal, formatRupiah } from "@/lib/format";
import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Open trip wisata dari Malang – Maju Jaya Tour & Travel";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return trips.map((t) => ({ slug: t.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trip = getTrip(slug);
  return renderOg({
    eyebrow: trip ? `Open trip · ${formatRentangTanggal(trip.startDate, trip.endDate)}` : "Open trip",
    title: trip?.name ?? "Open Trip dari Malang",
    footer: trip ? `${formatRupiah(trip.pricePerPerson)}/orang · Sisa ${trip.seatsLeft} kursi` : undefined,
  });
}
