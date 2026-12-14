"use client";

import { useEffect, useRef, useState } from "react";

// スクロールすると緑パネルが画面に固定(sticky)されて全画面を覆い、
// 上の写真が完全に隠れた状態で、スローガンが下からグイッとせり上がる演出。
export default function SloganReveal({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0); // 0〜1 の進捗（固定中のスクロール量）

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
      // パネルが画面を完全に覆ってから（上端が画面外=top<=0）テキストを出す
      const prog = -rect.top / (vh * 0.42);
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
    // 外側に高さを持たせてスクロール量を確保（この間ずっと固定される）
    <section ref={ref} className="relative bg-green" style={{ height: "165vh" }}>
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden bg-green">
        <div className="mx-auto max-w-6xl px-6 text-center">
          {lines.map((line, i) => {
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
      </div>
    </section>
  );
}
