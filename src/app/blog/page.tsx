import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PostCard } from "@/components/Cards";
import { posts } from "@/data/posts";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Blog Tips Perjalanan & Wisata",
  description:
    "Tips naik travel antar kota, panduan sewa mobil carter rombongan, dan persiapan open trip wisata Jawa Timur dari tim Maju Jaya Tour & Travel.",
  path: "/blog",
});

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  return (
    <>
      <Breadcrumbs items={[{ name: "Beranda", path: "/" }, { name: "Blog", path: "/blog" }]} />
      <header className="mx-auto max-w-6xl px-4 pt-4 pb-2">
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">Blog Tips Perjalanan</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          Panduan praktis seputar travel antar kota, carter mobil, dan wisata di Jawa Timur.
        </p>
      </header>
      <section aria-label="Daftar artikel" className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((p, i) => (
            <PostCard key={p.slug} post={p} headingLevel={2} priority={i === 0} />
          ))}
        </div>
      </section>
    </>
  );
}
