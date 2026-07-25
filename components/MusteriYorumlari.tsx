"use client";

/* ═══════════════════════════════════════════════════════════════
   MusteriYorumlari — "BODEGA FİŞİ" derisi
   · zemin marka koyu tonu (--ink) — alt-yarı monotonluğunu kırar
   · kartlar krem kağıt "OPEN tabelası" (üst/alt maroon şerit, sert köşe)
   · Google mavi → tek renk sepia; yıldızlar marka gold'u
   · özet kart → kağıt fiş + gold rozet + üst/alt şerit
   Format: özet kart + 2 marquee + count-up + CTA.
═══════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CONFIG from "@/lib/config";

gsap.registerPlugin(ScrollTrigger);

const PAPER   = "#e7e1cf";       // fiş kağıdı
const ESPRESSO = "var(--navy)";  // section zemini — marka lacivedi (#054467)
const GOLD    = "var(--accent)";

function StarIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill={GOLD}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

/* Google logosu tek-renk (sepia) — kurumsal mavi yerine deriye uyumlu */
function GoogleMono() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="rgba(43,35,32,0.4)">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09zM12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23zM5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84zM12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

function Avatar({ isim }: { isim: string }) {
  const initials = isim.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div className="w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0"
      style={{ backgroundColor: "var(--primary)", color: PAPER, fontFamily: "var(--font-sans)" }}>
      {initials}
    </div>
  );
}

/* Kağıt kart ortak stil — sert köşe (OPEN tabelası hissi) */
const fisStyle: React.CSSProperties = {
  backgroundColor: PAPER,
  borderRadius: "3px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.28)",
};

/* OPEN tabelası şeridi — kartın üst ve altında yatay maroon bant */
function Serit() {
  return (
    <div style={{
      height: 5,
      backgroundColor: "var(--primary)",
      borderRadius: 1,
      flexShrink: 0,
      transform: "scaleY(2.4)",
      transformOrigin: "center",
    }} />
  );
}

function OzetKart() {
  const cardRef   = useRef<HTMLDivElement>(null);
  const ratingRef = useRef<HTMLSpanElement>(null);
  const countRef  = useRef<HTMLSpanElement>(null);
  const starsRef  = useRef<(HTMLDivElement | null)[]>([]);
  const { googleOrtalaması, yorumSayisi } = CONFIG.musteriYorumlari;

  useGSAP(() => {
    const trigger = { trigger: cardRef.current, start: "top 85%", once: true };
    /* immediateRender:false → tetik ateşlemezse kart ve yıldızlar görünür kalır. */
    gsap.from(cardRef.current, { y: 28, opacity: 0, duration: 0.6, ease: "power2.out", immediateRender: false, scrollTrigger: trigger });
    gsap.from(starsRef.current, { scale: 0.3, rotation: -35, opacity: 0, duration: 0.42, stagger: 0.1, ease: "back.out(2)", delay: 0.25, immediateRender: false, scrollTrigger: trigger });
    const rObj = { val: 0 };
    gsap.to(rObj, { val: googleOrtalaması, duration: 1.5, ease: "power2.out",
      onUpdate: () => { if (ratingRef.current) ratingRef.current.textContent = rObj.val.toFixed(1); }, scrollTrigger: trigger });
    const cObj = { val: 0 };
    gsap.to(cObj, { val: yorumSayisi, duration: 1.5, ease: "power2.out",
      onUpdate: () => { if (countRef.current) countRef.current.textContent = Math.round(cObj.val).toString(); }, scrollTrigger: trigger });
  }, { scope: cardRef });

  return (
    <div ref={cardRef} style={{
      ...fisStyle,
      maxWidth: 400, width: "100%",
      padding: "clamp(1.5rem, 3vw, 2rem) clamp(2rem, 4vw, 2.75rem)",
      textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.85rem",
      position: "relative",
    }}>
      <div style={{ width: "100%" }}><Serit /></div>

      {/* Gold rozet halkası — amblem tablosundaki dairesel damga diline gönderme */}
      <div style={{ display: "flex", gap: 6, alignItems: "center",
        padding: "0.5rem 1.1rem", borderRadius: 999, border: `1.5px solid ${GOLD}` }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} ref={(el) => { starsRef.current[i] = el; }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill={GOLD}>
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
        ))}
      </div>

      <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(3rem, 7vw, 4.5rem)", fontWeight: 700, color: "var(--ink)", lineHeight: 1, margin: 0 }}>
        <span ref={ratingRef}>{googleOrtalaması.toFixed(1)}</span>
        <span style={{ fontSize: "0.35em", fontWeight: 300, opacity: 0.4, marginLeft: "0.3em" }}>/ 5</span>
      </p>

      <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "rgba(43,35,32,0.55)", margin: 0 }}>
        <span ref={countRef}>{yorumSayisi}</span>+ misafir yorumu
      </p>

      <div style={{ display: "flex", alignItems: "center", gap: 6, opacity: 0.55 }}>
        <GoogleMono />
        <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--ink)" }}>
          Google Yorumları
        </span>
      </div>

      <div style={{ width: "100%" }}><Serit /></div>
    </div>
  );
}

type Yorum = (typeof CONFIG.musteriYorumlari.yorumlar)[number];

function YorumKarti({ yorum }: { yorum: Yorum }) {
  return (
    <div className="flex-shrink-0 p-5 flex flex-col gap-3" style={{ ...fisStyle, width: 300, minHeight: 268 }}>
      <Serit />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar isim={yorum.isim} />
          <div>
            <p className="font-semibold text-[13px] leading-none mb-1" style={{ fontFamily: "var(--font-sans)", color: "var(--ink)" }}>{yorum.isim}</p>
            <p className="text-[11px]" style={{ fontFamily: "var(--font-sans)", color: "rgba(43,35,32,0.45)" }}>{yorum.sure}</p>
          </div>
        </div>
        <GoogleMono />
      </div>
      <div className="flex gap-0.5">
        {Array.from({ length: yorum.puan }).map((_, i) => <StarIcon key={i} />)}
      </div>
      <p className="text-[13px] leading-relaxed line-clamp-4"
        style={{ fontFamily: "var(--font-sans)", color: "rgba(43,35,32,0.7)" }}>
        {yorum.yorum}
      </p>
      {/* Alt şerit dibe sabit → tüm kartlarda aynı hizada (grid düzeni) */}
      <div style={{ marginTop: "auto" }}><Serit /></div>
    </div>
  );
}

const DOUBLED = [...CONFIG.musteriYorumlari.yorumlar, ...CONFIG.musteriYorumlari.yorumlar];

export default function MusteriYorumlari() {
  return (
    <section className="py-24 md:py-32 overflow-hidden relative" style={{ backgroundColor: "transparent" }}>
      <div className="container mx-auto px-6 text-center mb-12">
        <p className="text-[10px] tracking-[0.45em] uppercase mb-4 font-bold"
          style={{ fontFamily: "var(--font-sans)", color: GOLD }}>
          Google Yorumları
        </p>
        <Image
          src="/yazilar/misafirlerimizin_deneyimleri_v2.png"
          alt="Misafirlerimizin Deneyimleri"
          width={2124}
          height={183}
          sizes="(max-width: 768px) 92vw, 760px"
          style={{ height: "clamp(2.14rem, 5.36vw, 4.28rem)", width: "auto", maxWidth: "92%", margin: "0 auto" }}
        />
      </div>

      <div className="flex justify-center px-6 mb-16">
        <OzetKart />
      </div>

      <div className="mb-4">
        <div className="flex gap-4" style={{ animation: "scrollLeft 40s linear infinite", width: "max-content" }}>
          {DOUBLED.map((y, i) => <YorumKarti key={i} yorum={y} />)}
        </div>
      </div>
      <div>
        <div className="flex gap-4" style={{ animation: "scrollRight 45s linear infinite", width: "max-content" }}>
          {[...DOUBLED].reverse().map((y, i) => <YorumKarti key={i} yorum={y} />)}
        </div>
      </div>

      <div className="mt-20 flex flex-col items-center px-6">
        <Image
          src="/yazilar/bizi_degerlendirin_v2.png"
          alt="Bizi değerlendirin"
          width={2088}
          height={290}
          sizes="(max-width: 768px) 85vw, 560px"
          style={{ height: "clamp(1.30rem, 3.46vw, 2.59rem)", width: "auto", maxWidth: "85%", marginBottom: "1.25rem" }}
        />
        <a href={CONFIG.musteriYorumlari.googleYorumUrl} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-[11px] tracking-widest uppercase font-bold transition-all duration-300 hover:scale-[1.03]"
          style={{ fontFamily: "var(--font-sans)", backgroundColor: GOLD, color: ESPRESSO }}>
          Google&apos;da Yorum Yaz
        </a>
      </div>
    </section>
  );
}
