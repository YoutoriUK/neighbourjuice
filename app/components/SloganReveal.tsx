"use client";

import { useEffect, useRef, useState } from "react";

// スクロールで画面に入ると、各行が下からスッとせり上がって現れるスローガン演出。
export default function SloganReveal({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // モーション軽減設定なら即表示
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-bg py-24 sm:py-32 md:py-44">
      <div className="mx-auto max-w-6xl px-6 text-center">
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.12em]">
            <span
              className="font-display inline-block font-bold text-green-deep leading-[1.12] tracking-tight text-[2.4rem] sm:text-6xl md:text-7xl"
              style={{
                transition:
                  "transform 950ms cubic-bezier(0.16,1,0.3,1), opacity 950ms cubic-bezier(0.16,1,0.3,1)",
                transitionDelay: `${i * 160}ms`,
                transform: shown ? "translateY(0)" : "translateY(115%)",
                opacity: shown ? 1 : 0,
              }}
            >
              {line}
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
