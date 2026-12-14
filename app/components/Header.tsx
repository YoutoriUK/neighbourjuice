"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useLang } from "@/lib/i18n";
import { copy, site } from "@/lib/content";

export default function Header() {
  const { lang, toggle } = useLang();
  const t = copy[lang].nav;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile home at the very top: let the hero photo show through a transparent header.
  const transparent = pathname === "/" && !scrolled && !open;

  const links = [
    { href: "/", label: t.home },
    { href: "/menu", label: t.menu },
    { href: "/about", label: t.about },
    { href: "/access", label: t.access },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        transparent
          ? "bg-transparent border-b border-transparent md:bg-green md:border-white/15"
          : "bg-green border-b border-white/15"
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
          <span className="wordmark text-lg md:text-xl text-cream">
            Neighbour Juice
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-xs font-semibold uppercase tracking-wider transition-colors hover:text-white ${
                isActive(l.href) ? "text-white" : "text-cream/75"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label="Switch language"
            className="text-xs font-semibold px-2.5 py-1.5 rounded-full border border-white/30 text-cream/90 hover:text-white hover:border-white/60 transition-colors"
          >
            {copy[lang].langLabel}
          </button>
          <a
            href={site.uberEats}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-green-deep hover:bg-cream transition-colors"
          >
            {t.order}
          </a>
          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            className="md:hidden p-2 text-cream"
          >
            <span className="block w-5 h-0.5 bg-current mb-1" />
            <span className="block w-5 h-0.5 bg-current mb-1" />
            <span className="block w-5 h-0.5 bg-current" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="md:hidden border-t border-white/15 bg-green px-5 py-4 flex flex-col gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`py-2 text-base font-medium ${
                isActive(l.href) ? "text-white" : "text-cream/85"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={site.uberEats}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex justify-center rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-green-deep"
          >
            {t.order}
          </a>
        </nav>
      )}
    </header>
  );
}
