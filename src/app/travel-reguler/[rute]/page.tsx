import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingForm } from "@/components/BookingForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PostCard, RouteCard } from "@/components/Cards";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Section } from "@/components/Section";
import { ButtonLink } from "@/components/Button";
import { CheckIcon, ClockIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { getPost, type Post } from "@/data/posts";
import { getRoute, routeName, routes } from "@/data/routes";
import { formatRupiah } from "@/lib/format";
import { routeOptions } from "@/lib/routeOptions";
import { offer, serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { waLink } from "@/lib/whatsapp";

export function generateStaticParams() {
  return routes.map((r) => ({ rute: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/travel-reguler/[rute]">) {
  const { rute } = await params;
  const route = getRoute(rute);
  if (!route) return {};
  return buildMetadata({ title: route.seoTitle, description: route.seoDescription, path: `/travel-reguler/${route.slug}` });
}

export default async function RoutePage({ params }: PageProps<"/travel-reguler/[rute]">) {
  const { rute } = await params;
  const route = getRoute(rute);
  if (!route) notFound();

  const name = routeName(route);
  const path = `/travel-reguler/${route.slug}`;
  const others = routes.filter((r) => r.slug !== route.slug);
  const related = route.relatedPosts.map(getPost).filter((p): p is Post => Boolean(p));
  const waMessage = `Halo Maju Jaya, saya ingin tanya travel ${name}. Apakah masih ada kursi untuk tanggal ...?`;

  const facts = [
    { label: "Harga", value: `${formatRupiah(route.pricePerPerson)} /orang` },
    { label: "Durasi", value: route.duration },
    { label: "Jarak", value: `± ${route.distanceKm} km` },
    { label: "Armada", value: route.vehicle },
  ];

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Beranda", path: "/" },
          { name: "Travel Reguler", path: "/travel-reguler" },
          { name: `Travel ${name}`, path },
        ]}
      />
      <JsonLd
        data={serviceSchema({
          name: `Travel ${name} Door to Door`,
          description: route.seoDescription,
          serviceType: "Travel antar kota (shuttle door to door)",
          path,
          areaServed: [route.from, route.to],
          offers: offer({ name: `Kursi travel ${name}`, price: route.pricePerPerson, path, unitText: "per orang" }),
        })}
      />

      <header className="mx-auto grid max-w-6xl gap-6 px-4 pt-4 pb-4 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">Travel {name} Door to Door</h1>
          <p className="mt-3 text-lg leading-relaxed text-muted">{route.intro}</p>
          <p className="mt-4 text-2xl font-bold">
            {formatRupiah(route.pricePerPerson)} <span className="text-base font-normal text-muted">/orang</span>
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#pesan-kursi">Pesan Kursi</ButtonLink>
            <ButtonLink href={waLink(waMessage)} external variant="whatsapp">
              <WhatsAppIcon /> Tanya Jadwal
            </ButtonLink>
          </div>
        </div>
        <PlaceholderImage
          alt={`Mobil travel rute ${name} dalam perjalanan`}
          label={route.imageLabel}
          ratio="4/3"
          priority
          sizes="(min-width: 768px) 560px, 100vw"
        />
      </header>

      <Section id="info-perjalanan" title={`Info Perjalanan ${name}`}>
        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="rounded-[var(--radius-card)] bg-white p-4 ring-1 ring-black/5">
              <dt className="text-sm text-muted">{f.label}</dt>
              <dd className="mt-1 font-semibold">{f.value}</dd>
            </div>
          ))}
        </dl>
        <h3 className="mt-8 text-lg font-bold">Keunggulan rute ini</h3>
        <ul className="mt-3 space-y-2">
          {route.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <CheckIcon className="mt-0.5 size-5 shrink-0 text-wa" /> {h}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="jadwal" title="Jadwal Keberangkatan" intro="Jam berangkat dari Malang. Penjemputan dimulai sekitar 30–60 menit sebelumnya.">
        <ul className="flex flex-wrap gap-3">
          {route.departures.map((t) => (
            <li key={t} className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl bg-white px-5 text-lg font-semibold ring-1 ring-black/10">
              <ClockIcon /> {t} WIB
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">Arah sebaliknya ({route.to}–{route.from}) tersedia dengan harga yang sama.</p>
      </Section>

      <Section id="jemput-antar" title="Area Jemput dan Antar">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-black/5">
            <h3 className="flex items-center gap-2 font-bold"><PinIcon /> Penjemputan di {route.from}</h3>
            <p className="mt-2 leading-relaxed text-muted">{route.pickupInfo}</p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-black/5">
            <h3 className="flex items-center gap-2 font-bold"><PinIcon /> Pengantaran di {route.to}</h3>
            <p className="mt-2 leading-relaxed text-muted">{route.dropoffInfo}</p>
          </div>
        </div>
      </Section>

      <Section id="pesan-kursi" title={`Pesan Kursi Travel ${name}`}>
        <BookingForm routes={routeOptions} defaultRoute={route.slug} />
      </Section>

      <Section id="faq" title={`FAQ Travel ${name}`}>
        <FaqList faqs={route.faqs} />
      </Section>

      <Section id="rute-lain" title="Rute Travel Lainnya">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((r) => (
            <RouteCard key={r.slug} route={r} />
          ))}
        </div>
        <p className="mt-6 text-muted">
          Berangkat bersama keluarga atau rombongan?{" "}
          <Link href="/carter" className="font-semibold text-brand-ink underline underline-offset-2">
            Carter mobil plus sopir
          </Link>{" "}
          mulai {formatRupiah(900000)} per hari, atau ikut{" "}
          <Link href="/open-trip" className="font-semibold text-brand-ink underline underline-offset-2">
            open trip wisata
          </Link>{" "}
          Desember 2026.
        </p>
      </Section>

      {related.length > 0 ? (
        <Section id="artikel-terkait" title="Artikel Terkait">
          <div className="grid gap-5 sm:grid-cols-2">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Section>
      ) : null}
    </>
  );
}
