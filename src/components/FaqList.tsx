import type { Faq } from "@/data/routes";

/** Accessible FAQ using native <details> (works without JS, content is in the HTML). */
export function FaqList({ faqs, headingLevel = 3 }: { faqs: Faq[]; headingLevel?: 3 | 4 }) {
  const H = headingLevel === 3 ? "h3" : "h4";
  return (
    <div className="divide-y divide-cream-deep overflow-hidden rounded-[var(--radius-card)] bg-white">
      {faqs.map((f) => (
        <details key={f.q} className="group px-5">
          <summary className="flex min-h-[56px] cursor-pointer items-center justify-between gap-4 py-3">
            <H className="text-base font-semibold">{f.q}</H>
            <span aria-hidden="true" className="text-xl transition group-open:rotate-45">+</span>
          </summary>
          <p className="pb-4 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
