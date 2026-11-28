import type { Metadata } from "next";
import { site } from "@/data/site";

type BuildMetadataInput = {
  /** Page title without brand suffix (template adds " | Maju Jaya Tour & Travel"). */
  title: string;
  description: string;
  /** Path starting with "/", used for canonical and og:url. */
  path: string;
  /** Use the title as-is, without template (home page). */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

/**
 * Per-page metadata: unique title/description, canonical, Open Graph, Twitter.
 * OG images come from the `opengraph-image` file convention (inherited by child
 * segments unless a segment defines its own).
 */
export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  publishedTime,
  modifiedTime,
}: BuildMetadataInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: "id_ID",
      type,
      ...(type === "article" ? { publishedTime, modifiedTime, authors: [site.name] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
