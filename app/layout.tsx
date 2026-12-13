import type { Metadata } from "next";
import { Zen_Maru_Gothic, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

const display = Zen_Maru_Gothic({
  weight: ["500", "700"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Noto_Sans_JP({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Neighbour Juice — 駒沢のフレッシュジュース & コーヒースタンド / Fresh Juice & Coffee Stand in Komazawa",
  description:
    "東京・駒沢の健康志向ジュースバー。フレッシュなスムージー、コールドプレスジュース、こだわりのコーヒー。A health-conscious juice bar in Komazawa, Tokyo — fresh smoothies, cold-pressed juices and coffee.",
  openGraph: {
    title: "Neighbour Juice — 駒沢のフレッシュジュース & コーヒースタンド",
    description:
      "注文を受けてからおつくりするコールドプレスジュースとスムージー、ていねいに淹れるコーヒー。東京・駒沢。",
    images: ["/img/trio-ledge.jpg"],
    type: "website",
  },
  icons: { icon: "/img/logo.jpg", apple: "/img/logo.jpg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
