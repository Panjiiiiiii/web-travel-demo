"use client";

import Link from "next/link";
import { useState } from "react";
import { navItems } from "@/data/site";

/** Small client island: only the mobile menu toggle needs JS. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="menu-mobile"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl border-2 border-dark px-3 font-semibold"
      >
        <span className="sr-only">{open ? "Tutup menu" : "Buka menu"}</span>
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
        </svg>
      </button>
      <nav
        id="menu-mobile"
        aria-label="Menu utama"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-cream-deep bg-white shadow-lg"
      >
        <ul className="mx-auto max-w-6xl px-4 py-2">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[52px] items-center border-b border-cream last:border-0 text-base font-medium"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
