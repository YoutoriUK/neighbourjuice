"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { copy, site } from "@/lib/content";
import InstagramIcon from "@/app/components/InstagramIcon";
import TikTokIcon from "@/app/components/TikTokIcon";

const YEAR = new Date().getFullYear();

export default function Footer() {
  const { lang } = useLang();
  const t = copy[lang];
  const year = YEAR;

  return (
    <footer className="mt-20 bg-green text-cream">
      <div className="mx-auto max-w-6xl px-5 py-14 grid gap-10 sm:grid-cols-3">
        <div>
          <p className="wordmark text-2xl text-cream">Neighbour Juice</p>
          <p className="mt-4 text-sm text-cream/90 max-w-xs">{t.footer.tagline}</p>
          <p className="mt-4 text-sm text-cream/80">{site.address[lang]}</p>
        </div>

        <div>
          <ul className="space-y-2 text-sm">
            <li><Link href="/menu" className="hover:text-citrus transition-colors">{t.nav.menu}</Link></li>
            <li><Link href="/about" className="hover:text-citrus transition-colors">{t.nav.about}</Link></li>
            <li><Link href="/access" className="hover:text-citrus transition-colors">{t.nav.access}</Link></li>
          </ul>
        </div>

        <div>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${site.instagramHandle}`} className="inline-flex items-center gap-2 hover:text-citrus transition-colors">
                <InstagramIcon className="h-5 w-5" />
                <span>{site.instagramHandle}</span>
              </a>
            </li>
            <li>
              <a href={site.tiktok} target="_blank" rel="noopener noreferrer" aria-label={`TikTok ${site.tiktokHandle}`} className="inline-flex items-center gap-2 hover:text-citrus transition-colors">
                <TikTokIcon className="h-5 w-5" />
                <span>{site.tiktokHandle}</span>
              </a>
            </li>
            <li>
              <a href={site.uberEats} target="_blank" rel="noopener noreferrer" className="hover:text-citrus transition-colors">
                Uber Eats
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/25">
        <div className="mx-auto max-w-6xl px-5 py-5 text-xs text-cream/70">
          © {year} Neighbour Juice. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
