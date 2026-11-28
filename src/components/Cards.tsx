import Link from "next/link";
import type { Route } from "@/data/routes";
import { routeName } from "@/data/routes";
import type { Trip } from "@/data/trips";
import type { Post } from "@/data/posts";
import { formatRentangTanggal, formatRupiah, formatTanggal } from "@/lib/format";
import { PlaceholderImage } from "./PlaceholderImage";
import { ArrowIcon, ClockIcon, SeatIcon } from "./icons";

const CARD = "group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white shadow-sm ring-1 ring-black/5 transition hover:shadow-md";
const SIZES = "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw";

export function RouteCard({ route, headingLevel = 3, priority = false }: { route: Route; headingLevel?: 2 | 3; priority?: boolean }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className={`${CARD} relative`}>
      <PlaceholderImage alt={`Mobil travel rute ${routeName(route)}`} label={route.imageLabel} tone="sunset" sizes={SIZES} priority={priority} className="rounded-none" />
      <div className="flex flex-1 flex-col p-5">
        <H className="text-lg font-bold">
          <Link href={`/travel-reguler/${route.slug}`} className="after:absolute after:inset-0 focus:outline-none">
            <span className="relative">Travel {routeName(route)}</span>
          </Link>
        </H>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
          <ClockIcon className="size-4" /> {route.duration} · {route.departures.length}x berangkat/hari
        </p>
        <p className="mt-3 text-sm text-muted">Mulai</p>
        <p className="text-xl font-bold">
          {formatRupiah(route.pricePerPerson)} <span className="text-sm font-normal text-muted">/orang</span>
        </p>
        <span className="mt-auto inline-flex items-center gap-1 pt-4 font-semibold text-brand-ink">
          Lihat jadwal <ArrowIcon className="size-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}

export function TripCard({ trip, headingLevel = 3, priority = false }: { trip: Trip; headingLevel?: 2 | 3; priority?: boolean }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const low = trip.seatsLeft <= 5;
  return (
    <article className={`${CARD} relative`}>
      <PlaceholderImage alt={trip.name} label={trip.imageLabel} tone="sea" sizes={SIZES} priority={priority} className="rounded-none" />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-medium text-muted">{formatRentangTanggal(trip.startDate, trip.endDate)}</p>
        <H className="mt-1 text-lg font-bold">
          <Link href={`/open-trip/${trip.slug}`} className="after:absolute after:inset-0 focus:outline-none">
            {trip.name}
          </Link>
        </H>
        <p className={`mt-2 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${low ? "bg-dark text-white" : "bg-cream text-dark"}`}>
          <SeatIcon className="size-4" /> Sisa {trip.seatsLeft} dari {trip.quota} kursi
        </p>
        <p className="mt-3 text-xl font-bold">
          {formatRupiah(trip.pricePerPerson)} <span className="text-sm font-normal text-muted">/orang</span>
        </p>
      </div>
    </article>
  );
}

export function PostCard({ post, headingLevel = 3, priority = false }: { post: Post; headingLevel?: 2 | 3; priority?: boolean }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className={`${CARD} relative`}>
      <PlaceholderImage alt={post.title} label={post.imageLabel} tone="forest" sizes={SIZES} priority={priority} className="rounded-none" />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-muted">
          <time dateTime={post.datePublished}>{formatTanggal(post.datePublished)}</time> · {post.readingMinutes} menit baca
        </p>
        <H className="mt-1 text-lg font-bold">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 focus:outline-none">
            {post.title}
          </Link>
        </H>
        <p className="mt-2 text-sm leading-relaxed text-muted">{post.excerpt}</p>
      </div>
    </article>
  );
}
