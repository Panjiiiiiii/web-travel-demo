import Link from "next/link";
import { site } from "@/data/site";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className="flex min-h-[48px] items-center gap-2.5" aria-label={`${site.name} – ke beranda`}>
      <span
        aria-hidden="true"
        className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand text-base font-extrabold tracking-tight text-dark"
      >
        MJ
      </span>
      <span className={`text-[15px] leading-tight font-bold ${inverted ? "text-cream" : "text-dark"}`}>
        Maju Jaya
        <span className={`block text-xs font-medium ${inverted ? "text-cream/80" : "text-muted"}`}>Tour &amp; Travel</span>
      </span>
    </Link>
  );
}
