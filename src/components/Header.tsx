import Link from "next/link";
import { navItems } from "@/data/site";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-cream-deep bg-white/95 backdrop-blur">
      <a href="#konten" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-dark focus:px-4 focus:py-2 focus:text-white">
        Langsung ke konten
      </a>
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
        <Logo />
        <nav aria-label="Menu utama" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.slice(1).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-[48px] items-center rounded-xl px-3 font-medium hover:bg-cream">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
