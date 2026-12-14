"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { copy, site } from "@/lib/content";
import CloudBubble from "@/app/components/CloudBubble";

export default function Home() {
  const { lang } = useLang();
  const t = copy[lang];

  return (
    <div>
      {/* ── Hero ─────────────────────────────────── */}
      <section className="relative flex min-h-[100lvh] md:min-h-[calc(100svh-4rem)] items-start overflow-hidden">
        {/* Mobile hero image */}
        <img
          src="/img/top-mobile.jpg"
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center md:hidden"
        />
        {/* Desktop hero image */}
        <img
          src="/img/cups-window.jpg"
          alt=""
          className="absolute inset-0 -z-20 hidden h-full w-full object-cover object-[50%_55%] md:block"
        />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(180deg, rgba(20,42,32,0.45) 0%, rgba(20,42,32,0.33) 42%, rgba(20,42,32,0.6) 100%)",
          }}
        />
        <div className="w-full px-6 sm:px-10 max-w-6xl mx-auto pt-40 sm:pt-24 lg:pt-28">
          <div className="max-w-2xl mx-auto text-center">
            <div className="relative inline-block">
              <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-3 sm:mb-1 -rotate-2">
                <CloudBubble>{t.hero.tagline}</CloudBubble>
              </span>
              <h1 className="wordmark text-white text-[2.5rem] sm:text-6xl lg:text-7xl leading-[0.95] whitespace-nowrap">
                Neighbour Juice
              </h1>
            </div>

            <p className="mt-1.5 whitespace-nowrap text-[14px] font-medium uppercase tracking-[0.08em] text-white/85 md:hidden">
              - Local Juice &amp; Coffee Stand -
            </p>

            <div className="mt-[46px] sm:mt-6 flex flex-col sm:flex-row items-center gap-10 sm:gap-3 sm:justify-center">
              <Link
                href="/menu"
                className="inline-flex justify-center whitespace-nowrap w-full max-w-[275px] sm:w-[225px] sm:max-w-none rounded-full bg-white px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-green-deep hover:bg-cream transition-colors"
              >
                {t.hero.ctaMenu}
              </Link>
              <a
                href={site.uberEats}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center whitespace-nowrap w-full max-w-[275px] sm:w-[225px] sm:max-w-none rounded-full bg-[#15271a]/80 ring-1 ring-white/30 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white hover:bg-[#15271a] transition-colors"
              >
                {t.hero.ctaOrder}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── About / Story band ───────────────────── */}
      <section className="bg-green text-cream">
        <div className="relative mx-auto max-w-6xl grid md:grid-cols-2 items-stretch min-h-[100lvh] md:min-h-0">
          {/* Photo: mobile = full-bleed background with scrim; PC = right column */}
          <div className="order-1 md:order-2 absolute inset-0 md:static md:min-h-0">
            <img src="/img/menu-board.jpg" alt="" className="h-full w-full object-cover object-[50%_28%] md:object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-green/95 via-green/80 to-green/55 md:hidden" />
          </div>
          <div className="relative z-10 order-2 md:order-1 px-6 sm:px-10 py-16 md:py-20 flex flex-col justify-center items-center text-center md:items-start md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold leading-tight md:whitespace-nowrap">{t.story.heading}</h2>
            <p className="mt-4 text-[15px] sm:text-base text-cream/90 max-w-md">{t.story.body}</p>
            <Link
              href="/about"
              className="mt-7 inline-flex justify-center whitespace-nowrap w-full max-w-[275px] sm:w-[225px] sm:max-w-none rounded-full bg-citrus px-6 py-3 text-sm font-semibold text-green-deep hover:bg-white transition-colors"
            >
              {t.story.cta}
            </Link>
          </div>
        </div>
      </section>

      {/* ── Instagram + Access ───────────────────── */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20 grid gap-6 md:grid-cols-3">
        <a
          href={site.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative overflow-hidden rounded-3xl border border-line"
        >
          <img
            src="/img/hero-strawberry.jpg"
            alt=""
            className="h-56 sm:h-64 w-full object-cover object-[35%_60%] transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10" />
          <div className="absolute inset-0 p-7 flex flex-col justify-end text-white">
            <p className="text-xl font-bold">{t.igBlock.heading}</p>
            <p className="mt-1.5 text-sm text-white/85 max-w-xs">{t.igBlock.body}</p>
            <span className="mt-3 text-sm font-semibold text-citrus">{t.igBlock.cta} →</span>
          </div>
        </a>

        <a
          href={site.tiktok}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative overflow-hidden rounded-3xl border border-line"
        >
          <img
            src="/img/tiktok.jpg"
            alt=""
            className="h-56 sm:h-64 w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10" />
          <div className="absolute inset-0 p-7 flex flex-col justify-end text-white">
            <p className="text-xl font-bold">{t.tiktokBlock.heading}</p>
            <p className="mt-1.5 text-sm text-white/85 max-w-xs">{t.tiktokBlock.body}</p>
            <span className="mt-3 text-sm font-semibold text-citrus">{t.tiktokBlock.cta} →</span>
          </div>
        </a>

        <Link
          href="/access"
          className="group relative overflow-hidden rounded-3xl border border-line"
        >
          <img
            src="/img/storefront.jpg"
            alt=""
            className="h-56 sm:h-64 w-full object-cover object-[50%_30%] transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10" />
          <div className="absolute inset-0 p-7 flex flex-col justify-end text-white">
            <p className="text-xl font-bold">{t.accessTeaser.heading}</p>
            <p className="mt-1.5 text-sm text-white/85 max-w-xs">{t.accessTeaser.body}</p>
            <span className="mt-3 text-sm font-semibold text-citrus">{t.accessTeaser.cta} →</span>
          </div>
        </Link>
      </section>
    </div>
  );
}
