// 手書き風のもくもく雲吹き出し（白い輪郭・塗りなし・下にしっぽ）
// 幅は中のテキストに合わせて伸縮。stroke は non-scaling で太さ一定。

const CLOUD_PATH =
  "M25,95 A50,50 0 0 1 95,34 A45,45 0 0 1 165,30 A45,45 0 0 1 235,36 " +
  "A55,55 0 0 1 293,92 A50,50 0 0 1 250,133 A40,40 0 0 1 190,140 " +
  "Q165,141 150,176 Q142,146 120,138 A48,48 0 0 1 60,132 A50,50 0 0 1 25,95 Z";

export default function CloudBubble({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      <svg
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: "calc(100% + 2.8rem)", height: "calc(100% + 3.4rem)" }}
        viewBox="0 0 320 190"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d={CLOUD_PATH}
          stroke="#ffffff"
          strokeOpacity="0.9"
          strokeWidth={2.4}
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="relative block whitespace-nowrap px-6 py-2.5 text-[11px] font-medium tracking-wide text-white">
        {children}
      </span>
    </span>
  );
}
