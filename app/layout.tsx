import type { Metadata, Viewport } from "next";
import { Anton, Inter, Alfa_Slab_One, Zilla_Slab } from "next/font/google";
import "./globals.css";
import CONFIG from "@/lib/config";
import ScrollAyar from "@/components/ScrollAyar";

/* ─── Fontlar (New York Choppers — Vintage Americana) ───────
   display → Anton: poster-ağır başlıklar (afiş "ONLY THE BEST" ruhu)
   sans    → Inter: gövde, etiket, buton + italic vurgular
   Not: Anton'un italic'i yoktur; italic vurgular Inter-italic ile yapılır.
─────────────────────────────────────────────────────────── */
const displayFont = Anton({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  variable: "--font-display",
  display: "swap",
});

const sansFont = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-sans",
  display: "swap",
});

/* Slab-serif sistem — markanın kendi harf dili (CHOPPERS wordmark + navbar
   HAKKIMIZDA slab-serif). Hakkımızda anlatı sayfasında kullanılır.
   slab → Alfa Slab One: chunky wood-type başlık (afiş/logo ağırlığı)
   slabText → Zilla Slab: aynı ailede okunaklı gövde + gerçek italik vurgu */
const slabFont = Alfa_Slab_One({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  variable: "--font-slab",
  display: "swap",
});

const slabTextFont = Zilla_Slab({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-slab-text",
  display: "swap",
});

export const metadata: Metadata = {
  title: CONFIG.marka,
  description: CONFIG.slogan,
  applicationName: CONFIG.marka,
  formatDetection: { telephone: false },
  appleWebApp: { capable: true, statusBarStyle: "default", title: CONFIG.marka },
};

/* Mobil temel — device-width + viewportFit:cover (çentik/safe-area), tema rengi
   (adres çubuğu krem zemine boyanır), kullanıcı yakınlaştırması AÇIK bırakılır
   (erişilebilirlik). maximumScale kısıtlanmaz. */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e1decc" },
    { media: "(prefers-color-scheme: dark)", color: "#1d3f57" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" data-scroll-behavior="smooth" className={`${displayFont.variable} ${sansFont.variable} ${slabFont.variable} ${slabTextFont.variable}`}>
      <body>
        <ScrollAyar />
        {children}
      </body>
    </html>
  );
}
