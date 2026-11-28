import { getRoute, routeName, routes } from "@/data/routes";
import { formatRupiah } from "@/lib/format";
import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Travel door to door Maju Jaya Tour & Travel";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return routes.map((r) => ({ rute: r.slug }));
}

export default async function Image({ params }: { params: Promise<{ rute: string }> }) {
  const { rute } = await params;
  const route = getRoute(rute);
  return renderOg({
    eyebrow: "Travel reguler door to door",
    title: route ? `Travel ${routeName(route)}` : "Travel Antar Kota dari Malang",
    footer: route ? `${formatRupiah(route.pricePerPerson)}/orang · ${route.duration}` : undefined,
  });
}
