"use client";

import { useEffect, useRef, useState } from "react";

// スクロール量に連動して、全画面の濃い緑パネルに切り替わり、
// スローガンの各行が下からグイッとせり上がって現れる演出。
export default function SloganReveal({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0); // 0〜1 のスクロール進捗

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setP(1);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // セクション上端が画面下(vh)に来た時=0、画面の35%まで上がった時=1
      const prog = (vh - rect.top) / (vh - vh * 0.35);
      setP(Math.min(1, Math.max(0, prog)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-green-deep"
    >
      <div className="mx-auto max-w-6xl px-6 text-center">
        {lines.map((line, i) => {
          // 行ごとに少し時間差
          const off = i * 0.12;
          const lp = Math.min(1, Math.max(0, (eased - off) / (1 - off)));
          return (
            <span key={i} className="block overflow-hidden pb-[0.14em]">
              <span
                className="font-display inline-block font-bold text-cream leading-[1.1] tracking-tight text-[2.8rem] sm:text-7xl md:text-8xl"
                style={{
                  transform: `translateY(${(1 - lp) * 115}%) scale(${0.94 + lp * 0.06})`,
                  opacity: lp,
                  willChange: "transform, opacity",
                }}
              >
                {line}
              </span>
            </span>
          );
        })}
      </div>
    </section>
  );
}
