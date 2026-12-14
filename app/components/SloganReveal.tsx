"use client";

import { useEffect, useRef, useState } from "react";

// スクロールで緑パネルが画面に固定(sticky)されて全画面を覆い、
// 覆った瞬間にスローガンが軽くポップして現れる（スクロール追従はしない＝軽い）。
export default function SloganReveal({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    let raf = 0;
    let done = false;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // パネルが画面をほぼ覆ったら一度だけ発火
      if (!done && rect.top <= vh * 0.18) {
        setShown(true);
        done = true;
      }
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

  return (
    // 外側に高さを持たせてスクロール量を確保（この間ずっと固定される）
    <section ref={ref} className="relative bg-green md:hidden" style={{ height: "165vh" }}>
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden bg-green">
        <div className="mx-auto max-w-6xl px-6 text-center">
          {lines.map((line, i) => (
            <span
              key={i}
              className="font-display block font-bold text-cream leading-[1.14] tracking-tight text-[2.8rem] sm:text-7xl md:text-8xl"
              style={{
                transition:
                  "transform 520ms cubic-bezier(0.34,1.56,0.64,1), opacity 300ms ease-out",
                transitionDelay: `${i * 90}ms`,
                transform: shown ? "translateY(0) scale(1)" : "translateY(0.45em) scale(0.9)",
                opacity: shown ? 1 : 0,
                willChange: "transform, opacity",
              }}
            >
              {line}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
