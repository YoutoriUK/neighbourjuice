"use client";

import { useLang } from "@/lib/i18n";
import { copy, site } from "@/lib/content";
import InstagramIcon from "@/app/components/InstagramIcon";
import TikTokIcon from "@/app/components/TikTokIcon";

export default function AccessPage() {
  const { lang } = useLang();
  const t = copy[lang];
  const a = t.accessPage;

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;

  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <header className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-green">{a.title}</h1>
        <p className="mt-4 text-[15px] sm:text-base text-muted">
          {a.lead
            .split(/(?<=[。.!?！？])/)
            .filter((s) => s.trim())
            .map((s, i) => (
              <span key={i} className="inline-block">
                {s}
              </span>
            ))}
        </p>
      </header>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {/* Info */}
        <div className="space-y-6">
          <InfoRow label={a.labels.address} value={site.address[lang]} />
          <InfoRow label={a.labels.hours} value={site.hours[lang]} />
          <InfoRow label={a.labels.closed} value={site.closed[lang]} />
          <InfoRow label={a.labels.service} value={site.service[lang]} />

          <div className="border-t border-line pt-6">
            <p className="text-xs uppercase tracking-widest text-muted/70 mb-3">{a.labels.delivery}</p>
            <a
              href={site.uberEats}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-green px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-deep transition-colors"
            >
              {t.nav.order} — Uber Eats
            </a>
          </div>

          <div className="border-t border-line pt-6">
            <p className="text-xs uppercase tracking-widest text-muted/70 mb-3">{a.labels.sns}</p>
            <div className="flex flex-col gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${site.instagramHandle}`}
                className="inline-flex items-center gap-2 text-green-deep hover:text-green transition-colors"
              >
                <InstagramIcon className="h-7 w-7" />
                <span className="text-sm font-medium">{site.instagramHandle}</span>
              </a>
              <a
                href={site.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`TikTok ${site.tiktokHandle}`}
                className="inline-flex items-center gap-2 text-green-deep hover:text-green transition-colors"
              >
                <TikTokIcon className="h-7 w-7" />
                <span className="text-sm font-medium">{site.tiktokHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="rounded-3xl overflow-hidden border border-line bg-cream min-h-[320px]">
          <iframe
            title="Map"
            src={mapSrc}
            className="w-full h-full min-h-[320px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-widest text-muted/70">{label}</p>
      <p className="mt-1 text-lg text-fg">{value}</p>
    </div>
  );
}
