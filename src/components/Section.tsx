import type { ReactNode } from "react";

export function Section({
  id,
  title,
  intro,
  children,
  className = "",
}: {
  id?: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}) {
  const headingId = id ? `${id}-judul` : undefined;
  return (
    <section id={id} aria-labelledby={headingId} className={`mx-auto max-w-6xl scroll-mt-20 px-4 py-10 md:py-14 ${className}`}>
      <h2 id={headingId} className="text-2xl font-bold tracking-tight md:text-3xl">
        {title}
      </h2>
      {intro ? <p className="mt-2 max-w-2xl text-muted">{intro}</p> : null}
      <div className="mt-6">{children}</div>
    </section>
  );
}
