/**
 * Renders JSON-LD as recommended by the Next.js JSON-LD guide: a plain
 * <script type="application/ld+json"> in the server-rendered HTML, with "<"
 * escaped to prevent script injection.
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
