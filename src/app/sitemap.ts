import type { MetadataRoute } from "next";
import { posts } from "@/data/posts";
import { routes } from "@/data/routes";
import { CONTENT_UPDATED_AT } from "@/data/site";
import { trips } from "@/data/trips";
import { absoluteUrl } from "@/lib/env";

/** Static + dynamic pages. Dates are fixed in data so builds stay deterministic. */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/travel-reguler", priority: 0.9, changeFrequency: "weekly" },
    { path: "/carter", priority: 0.8, changeFrequency: "monthly" },
    { path: "/open-trip", priority: 0.8, changeFrequency: "weekly" },
    { path: "/blog", priority: 0.6, changeFrequency: "weekly" },
    { path: "/kontak", priority: 0.5, changeFrequency: "monthly" },
  ];

  return [
    ...staticPages.map((p) => ({ url: absoluteUrl(p.path), lastModified: CONTENT_UPDATED_AT, changeFrequency: p.changeFrequency, priority: p.priority })),
    ...routes.map((r) => ({ url: absoluteUrl(`/travel-reguler/${r.slug}`), lastModified: CONTENT_UPDATED_AT, changeFrequency: "weekly" as const, priority: 0.9 })),
    ...trips.map((t) => ({ url: absoluteUrl(`/open-trip/${t.slug}`), lastModified: CONTENT_UPDATED_AT, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: p.dateModified, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
