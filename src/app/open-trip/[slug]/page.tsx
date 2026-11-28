import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink } from "@/components/Button";
import { PostCard, TripCard } from "@/components/Cards";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Section } from "@/components/Section";
import { CheckIcon, PinIcon, SeatIcon, WhatsAppIcon } from "@/components/icons";
import { getPost, type Post } from "@/data/posts";
import { getTrip, trips } from "@/data/trips";
import { formatRentangTanggal, formatRupiah } from "@/lib/format";
import { offer, serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { waLink } from "@/lib/whatsapp";

export function generateStaticParams() {
  return trips.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/open-trip/[slug]">) {
  const { slug } = await params;
  const trip = getTrip(slug);
  if (!trip) return {};
  return buildMetadata({ title: trip.seoTitle, description: trip.seoDescription, path: `/open-trip/${trip.slug}` });
}

export default async function TripPage({ params }: PageProps<"/open-trip/[slug]">) {
  const { slug } = await params;
  const trip = getTrip(slug);
  if (!trip) notFound();

  const path = `/open-trip/${trip.slug}`;
  const dates = formatRentangTanggal(trip.startDate, trip.endDate);
  const others = trips.filter((t) => t.slug !== trip.slug);
  const related = trip.relatedPosts.map(getPost).filter((p): p is Post => Boolean(p));
  const filled = trip.quota - trip.seatsLeft;
  const waMessage = `Halo Maju Jaya, saya ingin daftar ${trip.name} (${dates}).\nNama: \nJumlah peserta: \nNo. WhatsApp: `;

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Beranda", path: "/" },
          { name: "Open Trip", path: "/open-trip" },
          { name: trip.name, path },
        ]}
      />
      <JsonLd
        data={serviceSchema({
          name: trip.name,
          description: trip.seoDescription,
          serviceType: "Open trip wisata",
          path,
          areaServed: ["Malang", trip.destination],
          offers: offer({
            name: `${trip.name} – ${dates}`,
            price: trip.pricePerPerson,
            path,
            unitText: "per orang",
            availability: trip.seatsLeft === 0 ? "SoldOut" : trip.seatsLeft <= 5 ? "LimitedAvailability" : "InStock",
            availabilityEnds: `${trip.startDate}T00:00:00+07:00`,
            inventoryLevel: trip.seatsLeft,
          }),
        })}
      />

      <header className="mx-auto grid max-w-6xl gap-6 px-4 pt-4 pb-4 md:grid-cols-2 md:items-center">
        <div>
          <p className="font-medium text-muted">{dates} · {trip.durationLabel}</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight md:text-4xl">{trip.name}</h1>
          <p className="mt-3 text-lg leading-relaxed text-muted">{trip.summary}</p>
          <p className="mt-4 text-2xl font-bold">
            {formatRupiah(trip.pricePerPerson)} <span className="text-base font-normal text-muted">/orang</span>
          </p>
          <div className="mt-3">
            <p className="flex items-center gap-2 font-semibold">
              <SeatIcon /> Sisa {trip.seatsLeft} dari {trip.quota} kursi
            </p>
            <div className="mt-2 h-3 w-full max-w-xs overflow-hidden rounded-full bg-cream-deep" aria-hidden="true">
              <div className="h-full rounded-full bg-dark" style={{ width: `${(filled / trip.quota) * 100}%` }} />
            </div>
          </div>
          <ButtonLink href={waLink(waMessage)} external variant="whatsapp" className="mt-5 w-full sm:w-auto">
            <WhatsAppIcon /> Daftar via WhatsApp
          </ButtonLink>
        </div>
        <PlaceholderImage alt={trip.name} label={trip.imageLabel} tone="sea" ratio="4/3" priority sizes="(min-width: 768px) 560px, 100vw" />
      </header>

      <Section id="itinerary" title="Itinerary Perjalanan">
        <p className="mb-4 flex items-center gap-2 text-muted"><PinIcon /> Titik kumpul: {trip.meetingPoint}</p>
        <ol className="relative space-y-3 border-l-2 border-cream-deep pl-5">
          {trip.itinerary.map((it) => (
            <li key={it.time} className="rounded-xl bg-white p-4 ring-1 ring-black/5">
              <p className="text-sm font-semibold text-brand-ink">{it.time}</p>
              <p className="mt-0.5">{it.activity}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="fasilitas" title="Fasilitas dan Persiapan">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-black/5">
            <h3 className="font-bold">Sudah termasuk</h3>
            <ul className="mt-3 space-y-2">
              {trip.includes.map((x) => (
                <li key={x} className="flex gap-2"><CheckIcon className="size-5 shrink-0 text-wa" /> {x}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-black/5">
            <h3 className="font-bold">Belum termasuk</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {trip.excludes.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-black/5">
            <h3 className="font-bold">Yang perlu dibawa</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {trip.bring.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="faq" title="FAQ Open Trip">
        <FaqList faqs={trip.faqs} />
      </Section>

      <Section id="trip-lain" title="Open Trip Lainnya">
        <div className="grid gap-5 sm:grid-cols-2">
          {others.map((t) => <TripCard key={t.slug} trip={t} />)}
        </div>
        <p className="mt-6 text-muted">
          Ingin berangkat dengan rombongan sendiri?{" "}
          <Link href="/carter" className="font-semibold text-brand-ink underline underline-offset-2">Carter mobil plus sopir</Link>{" "}
          atau lihat{" "}
          <Link href="/travel-reguler" className="font-semibold text-brand-ink underline underline-offset-2">jadwal travel reguler</Link>.
        </p>
      </Section>

      {related.length > 0 ? (
        <Section id="artikel-terkait" title="Artikel Terkait">
          <div className="grid gap-5 sm:grid-cols-2">
            {related.map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        </Section>
      ) : null}
    </>
  );
}
