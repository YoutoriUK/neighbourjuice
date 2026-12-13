"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import {
  copy,
  menu,
  fruits,
  descLocalized,
  type MenuSection,
  type DrinkItem,
  type Bi,
} from "@/lib/content";
import type { Lang } from "@/lib/i18n";

export default function MenuPage() {
  const { lang } = useLang();
  const t = copy[lang].menuPage;

  const [cat, setCat] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const fruitActive = selected.length > 0;

  const toggleFruit = (key: string) =>
    setSelected((s) => (s.includes(key) ? s.filter((x) => x !== key) : [...s, key]));
  const matches = (it: DrinkItem) => selected.every((k) => it.ing?.includes(k));

  const bi = (b: Bi) => b[lang];
  const primary = (it: DrinkItem) => (lang === "ja" && it.ja ? it.ja : it.name);

  // Compute the sections to show, from category + ingredient filters.
  let secs: MenuSection[];
  if (cat) {
    const s0 = menu.find((s) => s.key === cat)!;
    const items = s0.fruit && fruitActive ? s0.items.filter(matches) : s0.items;
    secs = items.length ? [{ ...s0, items }] : [];
  } else if (fruitActive) {
    secs = menu
      .filter((s) => s.fruit)
      .map((s) => ({ ...s, items: s.items.filter(matches) }))
      .filter((s) => s.items.length > 0);
  } else {
    secs = menu;
  }

  const count = secs.reduce((n, s) => n + s.items.length, 0);
  const activeCount = (cat ? 1 : 0) + selected.length;
  const catIsFruit = !cat || !!menu.find((s) => s.key === cat)?.fruit;
  const showNoMatch = fruitActive && catIsFruit && secs.length === 0;

  return (
    <div className="mx-auto max-w-6xl px-5 py-5 pb-28 md:py-7 md:pb-7">
      <header className="mb-4">
        <h1 className="text-2xl md:text-3xl font-bold text-green">{t.title}</h1>
      </header>

      <div className="grid gap-5 lg:grid-cols-[210px_1fr] lg:gap-8">
        {/* ── Filter sidebar ─────────────────────── */}
        <aside className="hidden lg:block lg:sticky lg:top-20 lg:self-start lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto lg:pr-1">
          <div className="rounded-3xl border border-line bg-cream p-4 sm:p-5">
            <FilterPanel
              t={t}
              cat={cat}
              setCat={setCat}
              selected={selected}
              setSelected={setSelected}
              toggleFruit={toggleFruit}
              fruitActive={fruitActive}
              bi={bi}
              lang={lang}
            />
          </div>
        </aside>

        {/* ── Menu content ───────────────────────── */}
        <div className="min-w-0">
          {fruitActive && !showNoMatch && (
            <p className="mb-4 text-sm text-muted">
              <span className="font-semibold text-green">
                {selectedFruitLabels(selected, lang)}
              </span>{" "}
              — {t.results.replace("{n}", String(count))}
            </p>
          )}

          {showNoMatch ? (
            <div className="rounded-3xl border border-dashed border-green/50 bg-green/[0.06] px-6 py-12 text-center">
              <div className="text-4xl">🥤✨</div>
              <p className="mt-4 text-green-deep font-semibold max-w-md mx-auto leading-relaxed">
                {t.noMatch}
              </p>
              <button
                onClick={() => setSelected([])}
                className="mt-6 inline-flex rounded-full bg-green px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-deep transition-colors"
              >
                ✕ {t.clear}
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {secs.map((section) => (
                <Section
                  key={section.key}
                  section={section}
                  lang={lang}
                  t={t}
                  bi={bi}
                  primary={primary}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Mobile: floating filter button + bottom sheet ── */}
      <button
        onClick={() => setFilterOpen(true)}
        className="lg:hidden fixed bottom-5 left-1/2 -translate-x-1/2 z-40 inline-flex items-center gap-2 rounded-full bg-green px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-green-deep/30"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 5h18M6 12h12M10 19h4" />
        </svg>
        {lang === "ja" ? "絞り込み" : "Filter"}
        {activeCount > 0 && (
          <span className="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-bold text-green">
            {activeCount}
          </span>
        )}
      </button>

      {filterOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <button
            aria-label="閉じる"
            onClick={() => setFilterOpen(false)}
            className="absolute inset-0 bg-black/40"
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[82vh] overflow-y-auto rounded-t-3xl bg-bg px-5 pt-3 pb-8 shadow-2xl">
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-line" />
            <div className="mb-4 flex items-center justify-between">
              <p className="text-base font-bold text-green-deep">{lang === "ja" ? "絞り込み" : "Filter"}</p>
              <button onClick={() => setFilterOpen(false)} className="px-2 py-1 text-lg leading-none text-muted/80">✕</button>
            </div>
            <FilterPanel
              t={t}
              cat={cat}
              setCat={setCat}
              selected={selected}
              setSelected={setSelected}
              toggleFruit={toggleFruit}
              fruitActive={fruitActive}
              bi={bi}
              lang={lang}
            />
            <button
              onClick={() => setFilterOpen(false)}
              className="mt-6 w-full rounded-full bg-green py-3.5 text-sm font-semibold text-white"
            >
              {lang === "ja" ? `${count}件を見る` : `Show ${count} drinks`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function selectedFruitLabels(selected: string[], lang: Lang) {
  return fruits
    .filter((f) => selected.includes(f.key))
    .map((f) => `${f.emoji} ${f.label[lang]}`)
    .join(" ＋ ");
}

function CatBtn({
  label,
  selected,
  onClick,
  accent,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
  accent?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`group flex items-center gap-2 rounded-full lg:rounded-xl px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors lg:w-full lg:text-left ${
        selected ? "bg-green text-white" : "text-fg/70 hover:bg-green/10 hover:text-green-deep"
      }`}
    >
      {accent && (
        <span
          className="hidden lg:inline-block h-2 w-2 rounded-full shrink-0"
          style={{ background: selected ? "rgba(255,255,255,0.9)" : accent }}
        />
      )}
      {label}
    </button>
  );
}

function FruitChip({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-3 py-1.5 text-sm font-medium border transition-colors ${
        selected
          ? "bg-green text-white border-green"
          : "bg-bg text-fg/80 border-line hover:border-green/50 hover:text-green"
      }`}
    >
      {label}
    </button>
  );
}

function copyMenu(lang: Lang) {
  return copy[lang].menuPage;
}

function Section({
  section,
  lang,
  t,
  bi,
  primary,
}: {
  section: MenuSection;
  lang: Lang;
  t: ReturnType<typeof copyMenu>;
  bi: (b: Bi) => string;
  primary: (it: DrinkItem) => string;
}) {
  return (
    <section>
      <div className="mb-3">
        <div className="flex items-baseline gap-3">
          <span className="inline-block h-3 w-3 rounded-full shrink-0" style={{ background: section.accent }} />
          <h2 className="text-xl md:text-2xl font-bold text-green">{bi(section.title)}</h2>
          {section.note && (
            <span className="hidden sm:inline whitespace-nowrap text-xs sm:text-sm text-muted/90 font-medium">{bi(section.note)}</span>
          )}
          <span className="flex-1 h-px bg-line self-center" />
        </div>
        {section.note && (
          <p className="sm:hidden mt-1 pl-6 text-xs text-muted/90 font-medium">{bi(section.note)}</p>
        )}
      </div>

      {section.layout === "hotice" ? (
        <HotIce section={section} t={t} lang={lang} primary={primary} />
      ) : section.layout === "names" ? (
        <Names section={section} primary={primary} />
      ) : (
        <ul className="grid gap-2 sm:grid-cols-2">
          {section.items.map((it) => (
            <li
              key={it.name}
              className="flex items-start justify-between gap-3 rounded-xl bg-cream border border-line px-3.5 py-2.5"
            >
              <div className="min-w-0">
                <p className="font-bold text-fg leading-snug text-[15px]">
                  {primary(it)}
                  {it.tag && (
                    <span className="ml-2 align-middle rounded-full bg-green/10 text-green text-[10px] font-semibold px-2 py-0.5">
                      {it.tag[lang]}
                    </span>
                  )}
                </p>
                {it.desc && <p className="mt-0.5 text-[13px] text-muted leading-snug">{descLocalized(it.desc, lang)}</p>}
              </div>
              {it.price && <p className="font-bold text-citrus whitespace-nowrap text-[15px]">{it.price}</p>}
            </li>
          ))}
        </ul>
      )}

      {section.footnotes && (
        <div className="mt-4 space-y-0.5">
          {section.footnotes.map((f, i) => (
            <p key={i} className="text-xs text-muted/80">{bi(f)}</p>
          ))}
        </div>
      )}
    </section>
  );
}

function HotIce({
  section,
  t,
  lang,
  primary,
}: {
  section: MenuSection;
  t: ReturnType<typeof copyMenu>;
  lang: Lang;
  primary: (it: DrinkItem) => string;
}) {
  return (
    <div className="rounded-2xl bg-cream border border-line overflow-hidden">
      <div className="flex items-center justify-end gap-6 px-4 sm:px-5 py-2 border-b border-line bg-green-deep/[0.03]">
        <span className="w-12 text-right text-[11px] font-semibold uppercase tracking-wider text-muted/70">{t.hot}</span>
        <span className="w-12 text-right text-[11px] font-semibold uppercase tracking-wider text-muted/70">{t.ice}</span>
      </div>
      <ul className="divide-y divide-line">
        {section.items.map((it) => {
          const hasPrices =
            it.hot !== undefined && it.ice !== undefined && (it.hot !== "" || it.ice !== "");
          return (
            <li key={it.name} className="flex items-center justify-between gap-4 px-4 sm:px-5 py-2">
              <div className="min-w-0">
                <p className="font-semibold text-fg leading-snug">{primary(it)}</p>
                {it.desc && <p className="text-xs text-muted/90 mt-0.5">{descLocalized(it.desc, lang)}</p>}
              </div>
              {hasPrices ? (
                <div className="flex items-center gap-6 shrink-0">
                  <span className="w-12 text-right text-sm font-semibold text-citrus">{it.hot || "—"}</span>
                  <span className="w-12 text-right text-sm font-semibold text-citrus">{it.ice || "—"}</span>
                </div>
              ) : (
                <span className="shrink-0 text-sm font-semibold text-citrus whitespace-nowrap">
                  {it.desc ? "" : it.price}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Names({
  section,
  primary,
}: {
  section: MenuSection;
  primary: (it: DrinkItem) => string;
}) {
  return (
    <ul className="grid gap-2 grid-cols-2 sm:grid-cols-3">
      {section.items.map((it) => (
        <li
          key={it.name}
          className="flex items-center justify-between gap-2 rounded-lg bg-cream border border-line px-3 py-2"
        >
          <p className="text-sm font-semibold text-fg truncate min-w-0">{primary(it)}</p>
          {it.price && <span className="text-sm font-semibold text-citrus shrink-0">{it.price}</span>}
        </li>
      ))}
    </ul>
  );
}

function FilterPanel({
  t,
  cat,
  setCat,
  selected,
  setSelected,
  toggleFruit,
  fruitActive,
  bi,
  lang,
}: {
  t: ReturnType<typeof copyMenu>;
  cat: string | null;
  setCat: (v: string | null) => void;
  selected: string[];
  setSelected: (v: string[]) => void;
  toggleFruit: (key: string) => void;
  fruitActive: boolean;
  bi: (b: Bi) => string;
  lang: Lang;
}) {
  return (
    <>
      <p className="px-1 text-[11px] font-semibold uppercase tracking-widest text-muted/70 mb-2.5">
        {t.categoryLabel}
      </p>
      <div className="flex flex-wrap lg:flex-nowrap lg:flex-col gap-1.5">
        <CatBtn label={t.allLabel} selected={!cat} onClick={() => setCat(null)} />
        {menu.map((s) => (
          <CatBtn
            key={s.key}
            accent={s.accent}
            label={bi(s.title)}
            selected={cat === s.key}
            onClick={() => setCat(cat === s.key ? null : s.key)}
          />
        ))}
      </div>

      <div className="mt-5 pt-5 border-t border-line">
        <div className="flex items-center justify-between gap-2 px-1 mb-3">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted/70">
            {t.filterLabel}
          </p>
          {fruitActive && (
            <button
              onClick={() => setSelected([])}
              className="text-[11px] font-semibold text-green hover:text-green-deep transition-colors"
            >
              ✕ {t.clear}
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {fruits.map((f) => (
            <FruitChip
              key={f.key}
              label={`${f.emoji} ${f.label[lang]}`}
              selected={selected.includes(f.key)}
              onClick={() => toggleFruit(f.key)}
            />
          ))}
        </div>
      </div>
    </>
  );
}
