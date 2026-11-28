import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PostCard, RouteCard, TripCard } from "@/components/Cards";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { Section } from "@/components/Section";
import { getPost, posts, type Block } from "@/data/posts";
import { getRoute, type Route } from "@/data/routes";
import { getTrip, type Trip } from "@/data/trips";
import { formatTanggal } from "@/lib/format";
import { articleSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.seoTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.datePublished,
    modifiedTime: post.dateModified,
  });
}

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case "h2":
      return <h2 key={i}>{b.text}</h2>;
    case "h3":
      return <h3 key={i}>{b.text}</h3>;
    case "ul":
      return <ul key={i}>{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
    case "ol":
      return <ol key={i}>{b.items.map((x) => <li key={x}>{x}</li>)}</ol>;
    default:
      return <p key={i}>{b.text}</p>;
  }
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const relRoutes = post.relatedRoutes.map(getRoute).filter((r): r is Route => Boolean(r));
  const relTrips = post.relatedTrips.map(getTrip).filter((t): t is Trip => Boolean(t));
  const morePosts = posts.filter((p) => p.slug !== post.slug);

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Beranda", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path },
        ]}
      />
      <JsonLd
        data={articleSchema({
          headline: post.title,
          description: post.description,
          path,
          image: `${path}/opengraph-image`,
          datePublished: post.datePublished,
          dateModified: post.dateModified,
          author: post.author,
        })}
      />
      <article className="mx-auto max-w-3xl px-4 pt-4 pb-6">
        <header>
          <h1 className="text-3xl leading-tight font-extrabold tracking-tight md:text-4xl">{post.title}</h1>
          <p className="mt-3 text-sm text-muted">
            Oleh {post.author} · Terbit <time dateTime={post.datePublished}>{formatTanggal(post.datePublished)}</time> · Diperbarui{" "}
            <time dateTime={post.dateModified}>{formatTanggal(post.dateModified)}</time> · {post.readingMinutes} menit baca
          </p>
          <PlaceholderImage alt={post.title} label={post.imageLabel} tone="forest" priority className="mt-6" sizes="(min-width: 768px) 720px, 100vw" />
        </header>
        <div className="prose-id mt-8 text-[17px]">{post.body.map(renderBlock)}</div>
        <aside className="mt-8 rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-black/5">
          <p className="font-semibold">Siap berangkat?</p>
          <p className="mt-1 text-muted">
            Cek <Link href="/travel-reguler" className="font-semibold text-brand-ink underline underline-offset-2">jadwal travel reguler</Link>,{" "}
            <Link href="/carter" className="font-semibold text-brand-ink underline underline-offset-2">carter mobil</Link>, atau{" "}
            <Link href="/open-trip" className="font-semibold text-brand-ink underline underline-offset-2">open trip</Link> kami.
          </p>
        </aside>
      </article>

      {relRoutes.length > 0 ? (
        <Section id="rute-terkait" title="Rute Travel Terkait">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relRoutes.map((r) => <RouteCard key={r.slug} route={r} />)}
          </div>
        </Section>
      ) : null}

      {relTrips.length > 0 ? (
        <Section id="trip-terkait" title="Open Trip Terkait">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relTrips.map((t) => <TripCard key={t.slug} trip={t} />)}
          </div>
        </Section>
      ) : null}

      <Section id="artikel-lain" title="Artikel Lainnya">
        <div className="grid gap-5 sm:grid-cols-2">
          {morePosts.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
