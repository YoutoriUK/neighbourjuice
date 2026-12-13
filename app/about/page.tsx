"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { copy, site } from "@/lib/content";

export default function AboutPage() {
  const { lang } = useLang();
  const t = copy[lang];
  const sectionImages = ["/img/sign.jpg", "/img/apples.jpg", "/img/craft.jpg"];
  const story = {
    ja: {
      heading: "はじまりの話",
      body: "オーストラリアでコーヒーを学び、ロンドンで健康志向のジュースが日常に根づいているのを知りました。その文化を日本にも持ち込みたい——。ロンドンで拠点にしていた街の空気感が駒沢とぴったり重なって、この場所でお店をオープンしました。",
    },
    en: {
      heading: "How it all started",
      body: "I learned coffee in Australia, and in London I saw how health-focused juices had become part of everyday life. I wanted to bring that culture home to Japan — and the neighbourhood I'd based myself in in London felt just like Komazawa. So this is where we opened our doors.",
    },
  }[lang];

  return (
    <div>
      <header className="mx-auto max-w-4xl px-5 pt-12 md:pt-16">
        <h1 className="text-3xl md:text-4xl font-bold text-green">{t.aboutPage.title}</h1>
        <p className="mt-4 text-[15px] sm:text-base text-muted md:whitespace-nowrap">{t.aboutPage.lead}</p>
      </header>

      <section className="mx-auto max-w-4xl px-5 pt-10 md:pt-14">
        <div className="grid gap-6 md:gap-10 md:grid-cols-2 items-center">
          <div>
            <div className="h-1 w-10 rounded-full bg-citrus mb-4" />
            <h2 className="text-xl md:text-2xl font-bold text-green">{story.heading}</h2>
            <p className="mt-3 text-[15px] sm:text-base text-muted">{story.body}</p>
          </div>
          <div className="mx-auto w-full max-w-[280px]">
            <video
              src="/video/story.mp4"
              poster="/video/poster.jpg"
              controls
              playsInline
              preload="metadata"
              className="w-full aspect-[9/16] rounded-3xl border border-line bg-black object-cover"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-5 py-12 md:py-14 space-y-14 md:space-y-20">
        {t.aboutPage.sections.map((s, i) => (
          <section
            key={i}
            className="grid gap-6 md:gap-10 md:grid-cols-2 items-center"
          >
            <div className={i % 2 === 0 ? "md:order-2" : "md:order-1"}>
              <div className="h-1 w-10 rounded-full bg-citrus mb-4" />
              <h2 className="text-xl md:text-2xl font-bold text-green md:whitespace-nowrap">{s.heading}</h2>
              <p className="mt-3 text-[15px] sm:text-base text-muted">
                {s.link && s.body.includes("{{link}}")
                  ? (() => {
                      const [before, after] = s.body.split("{{link}}");
                      return (
                        <>
                          {before}
                          <a
                            href={s.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-green hover:text-green-deep underline underline-offset-2 transition-colors"
                          >
                            {s.link.label}
                          </a>
                          {after}
                        </>
                      );
                    })()
                  : s.body}
              </p>
            </div>
            <div className={`overflow-hidden rounded-3xl border border-line ${i % 2 === 0 ? "md:order-1" : "md:order-2"}`}>
              <img src={sectionImages[i % sectionImages.length]} alt="" className="aspect-[4/3] w-full object-cover" />
            </div>
          </section>
        ))}
      </div>

      <div className="mx-auto max-w-4xl px-5 pb-16">
        <div className="rounded-3xl bg-green text-cream p-7 sm:p-8 md:p-10 text-center">
          <p className="text-[17px] sm:text-lg md:text-xl font-bold whitespace-nowrap">{t.footer.tagline}</p>
          <div className="mt-6 flex flex-nowrap md:flex-wrap justify-center gap-2 md:gap-3">
            <Link href="/menu" className="whitespace-nowrap rounded-full bg-citrus px-4 py-2.5 text-[13px] md:px-6 md:py-3 md:text-sm font-semibold text-green-deep hover:bg-white transition-colors">
              {t.nav.menu}
            </Link>
            <a
              href={site.uberEats}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-[13px] md:px-6 md:py-3 md:text-sm font-semibold text-green-deep hover:bg-cream transition-colors"
            >
              {t.nav.order}
            </a>
            <Link href="/access" className="whitespace-nowrap rounded-full border border-cream/30 px-4 py-2.5 text-[13px] md:px-6 md:py-3 md:text-sm font-semibold text-cream hover:bg-cream/10 transition">
              {t.nav.access}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
