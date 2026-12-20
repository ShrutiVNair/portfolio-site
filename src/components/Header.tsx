"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
        scrolled || open ? "bg-paper/92 backdrop-blur-sm border-b border-rule" : "border-b border-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name}, home`}>
          <Monogram />
          <span className="hidden text-[0.95rem] font-medium tracking-tight sm:inline">{site.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8 text-[0.92rem]">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-graphite transition-colors hover:text-ink">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.resume} className="btn btn-line !min-h-9 !px-4 text-[0.85rem]" download>
                Résumé
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="md:hidden -mr-2 flex h-11 w-11 items-center justify-center"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-6">
            <span
              className={`absolute left-0 h-px w-6 bg-ink transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
            />
            <span
              className={`absolute left-0 h-px w-6 bg-ink transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
            />
          </span>
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="md:hidden border-t border-rule bg-paper"
      >
        <ul className="wrap flex flex-col py-4">
          {nav.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                onClick={() => setOpen(false)}
                className="block py-3 font-serif text-3xl tracking-tight"
              >
                {n.label}
              </Link>
            </li>
          ))}
          <li className="pt-4 pb-2">
            <a href={site.resume} className="btn btn-ink" download>
              Download résumé <span className="arrow" aria-hidden>↓</span>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export function Monogram({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="shrink-0">
      <rect x="0.5" y="0.5" width="31" height="31" rx="2" fill="none" stroke="currentColor" />
      <text
        x="16"
        y="21.5"
        textAnchor="middle"
        fontFamily="var(--font-newsreader), Georgia, serif"
        fontSize="16"
        fill="currentColor"
        letterSpacing="-0.5"
      >
        SN
      </text>
      <rect x="23" y="5" width="4" height="4" fill="var(--accent)" />
    </svg>
  );
}
