import { getPost, posts } from "@/data/posts";
import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from "@/lib/og";

export const alt = "Artikel blog Maju Jaya Tour & Travel";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  return renderOg({ eyebrow: "Blog tips perjalanan", title: post?.title ?? "Blog Maju Jaya", footer: post ? `${post.readingMinutes} menit baca` : undefined });
}
