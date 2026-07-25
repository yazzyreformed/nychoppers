"use client";

/* ═══════════════════════════════════════════════════════════════
   HAKKIMIZDA — New York Choppers
   Menü dili kabuk (krem + damalı navy şeritler) + navbar png başlık.
   4 zikzak (dönüşümlü sol/sağ görsel + metin) bölüm.
   Anlatı yayı: köken → zanaat → malzeme → mekân.
   Vurgular MAVİ (navy) — Anton başlıkta renk vurgusu (italic YOK),
   Inter gövdede italic. Görseller: public/hakkimizda (IG çekimleri).
═══════════════════════════════════════════════════════════════ */

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CONFIG from "@/lib/config";
import kabuk from "../sayfa-kabuk.module.css";

gsap.registerPlugin(ScrollTrigger);

/* Başlıkta anahtar kelime vurgusu — RENK ile (slab başlık).
   Vn: navy · Vk: kırmızı — bölümler arası dönüşümlü, iki renk birlikte */
function Vn({ children }: { children: ReactNode }) {
  return <span style={{ color: "var(--navy)" }}>{children}</span>;
}
function Vk({ children }: { children: ReactNode }) {
  return <span style={{ color: "var(--primary)" }}>{children}</span>;
}
/* Gövdede italik vurgu — Inter italic (kırmızı; başlıklar navy → iki renk birlikte) */
function I({ children }: { children: ReactNode }) {
  return <em style={{ fontStyle: "italic", color: "var(--primary)", fontWeight: 500 }}>{children}</em>;
}

type Bolum = {
  gorsel: string;
  alt: string;
  taraf: "sol" | "sag";
  etiket: string;
  baslik: ReactNode;
  govde: ReactNode;
};

const ctaSolid: React.CSSProperties = {
  fontFamily: "var(--font-slab-text)", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.14em",
  textTransform: "uppercase", textDecoration: "none", color: "var(--light)",
  backgroundColor: "var(--navy)", padding: "12px 22px", borderRadius: 999,
};
const ctaGhost: React.CSSProperties = {
  fontFamily: "var(--font-slab-text)", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.14em",
  textTransform: "uppercase", textDecoration: "none", color: "var(--ink)",
  border: "1.5px solid rgba(5,68,103,0.35)", padding: "12px 22px", borderRadius: 999,
};

const BOLUMLER: Bolum[] = [
  {
    gorsel: "/hakkimizda/tabela.jpg", alt: "New York Choppers cephe tabelası", taraf: "sol",
    etiket: "Hikâyemiz",
    baslik: <>New York&apos;ta doğdu,<br />Ankara&apos;da <Vk>büyüdü.</Vk></>,
    govde: (
      <>
        <p>
          Chopped sandwich, New York&apos;un köşe bodega&apos;larının işidir: et, soğan, peynir
          üst üste dizilmez — birlikte <I>doğranır</I>, birlikte karışır. Biz o sokak ruhunu
          Türkiye&apos;ye ilk kez Ankara&apos;da getirdik.
        </p>
        <p>
          Aynı teknik, aynı iddia, aynı imza:{" "}
          <em style={{ fontStyle: "italic", color: "var(--primary)", fontWeight: 600 }}>Have a Choppers.</em>
        </p>
      </>
    ),
  },
  {
    gorsel: "/hakkimizda/tezgah.jpg", alt: "Tezgâhta taze hazırlanan chopped sandwich", taraf: "sag",
    etiket: "Zanaat",
    baslik: <>Önce doğranır.<br /><Vn>Sonra karışır.</Vn></>,
    govde: (
      <>
        <blockquote style={{
          fontFamily: "var(--font-slab-text)", fontStyle: "italic", fontSize: "clamp(1.1rem,1.55vw,1.38rem)",
          fontWeight: 500, color: "var(--ink)", lineHeight: 1.5, borderLeft: "2px solid var(--navy)",
          paddingLeft: "1.15rem", margin: 0,
        }}>
          &ldquo;Bıçak tezgâha vurur, malzemeler iç içe geçer — her lokmada aynı lezzet.&rdquo;
        </blockquote>
        <p>
          Her sipariş anında hazırlanır. Taze malzemeler tezgâhta <I>chop</I> edilir, kendi
          soslarımızla buluşur. Choppers mayo&apos;dan pesto sosa kadar — hepsi burada, elimizle.
        </p>
      </>
    ),
  },
  {
    gorsel: "/hakkimizda/ekmek.jpg", alt: "Her gün taze, susamlı hero ekmekleri", taraf: "sol",
    etiket: "Malzeme",
    baslik: <>Çıtır susamlı <Vk>hero,</Vk><br />her gün taze.</>,
    govde: (
      <>
        <p>
          Her şey ekmekle başlar. Çıtır kabuklu, bol susamlı <I>hero</I>&apos;lar her gün
          fırından tezgâha geçer.
        </p>
        <p>
          İçi doğranmış lezzetle doldurulur, kâğıda sarılır — kap, ısır, devam et. Doyurucu
          ama asla ağır; bir kere denersin, tekrar istersin.
        </p>
      </>
    ),
  },
  {
    gorsel: "/hakkimizda/mekan.jpg", alt: "New York Choppers Ankara — mekân atmosferi", taraf: "sag",
    etiket: "Mekân",
    baslik: <>Ankara&apos;da bir<br /><Vn>New York</Vn> köşesi.</>,
    govde: (
      <>
        <p>
          Mavi-beyaz karolar, duvarda vintage afişler, kapıda &ldquo;OPEN&rdquo; tabelası.
          {" "}{CONFIG.adres.split(",")[0]}&apos;de sıcak, samimi bir bodega atmosferi.
        </p>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "0.4rem" }}>
          <Link href="/menu" style={ctaSolid}>Menüyü Keşfet →</Link>
          <a href={CONFIG.googleMapsUrl} target="_blank" rel="noopener noreferrer" style={ctaGhost}>Yol Tarifi Al →</a>
        </div>
      </>
    ),
  },
];

function Zikzak({ bolum }: { bolum: Bolum }) {
  const ref = useRef<HTMLElement>(null);
  const sol = bolum.taraf === "sol";

  useGSAP(() => {
    const img = ref.current!.querySelector(".hk-img");
    const txt = ref.current!.querySelectorAll(".hk-txt");
    /* Sağlamlık: immediateRender:false → tetik ateşlemezse içerik GÖRÜNÜR kalır
       (fold-üstü ilk bölüm boş görünmesin). once → geçince tekrar gizlenmez. */
    const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } });
    tl.from(img, { x: sol ? -56 : 56, opacity: 0, duration: 1.1, ease: "power3.out", immediateRender: false }, 0)
      .from(txt, { y: 30, opacity: 0, duration: 0.9, stagger: 0.09, ease: "power3.out", immediateRender: false }, 0.15);
  }, { scope: ref });

  return (
    <section ref={ref} style={{ paddingTop: "clamp(2.5rem,6vw,5rem)", paddingBottom: "clamp(2.5rem,6vw,5rem)" }}>
      <div className={`flex flex-col items-center gap-12 lg:gap-20 ${sol ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
        {/* Görsel */}
        <div className="hk-img relative flex-shrink-0 w-full lg:w-auto overflow-hidden"
          style={{ width: "clamp(280px,40vw,470px)", aspectRatio: "4/5", borderRadius: "16px",
                   boxShadow: "0 26px 60px -28px rgba(5,68,103,0.55)", border: "1px solid rgba(5,68,103,0.12)" }}>
          <Image src={bolum.gorsel} alt={bolum.alt} fill sizes="(max-width:1024px) 90vw, 470px"
            style={{ objectFit: "cover" }} />
        </div>

        {/* Metin */}
        <div className="flex-1 flex flex-col gap-6">
          <p className="hk-txt" style={{ fontFamily: "var(--font-slab-text)", fontSize: "0.7rem", fontWeight: 700,
            letterSpacing: "0.42em", textTransform: "uppercase", color: "var(--navy)" }}>
            {bolum.etiket}
          </p>
          <h2 className="hk-txt" style={{ fontFamily: "var(--font-slab)", color: "var(--ink)",
            fontSize: "clamp(2rem,4.1vw,3.25rem)", fontWeight: 400, lineHeight: 1.08, letterSpacing: "-0.01em" }}>
            {bolum.baslik}
          </h2>
          <div className="hk-txt" style={{ width: 44, height: 2, backgroundColor: "var(--accent)" }} />
          <div className="hk-txt" style={{ fontFamily: "var(--font-slab-text)", color: "var(--muted)",
            fontSize: "clamp(1rem,1.1vw,1.12rem)", lineHeight: 1.78, display: "flex", flexDirection: "column", gap: "1.15rem" }}>
            {bolum.govde}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HakkimizdaSayfasi() {
  return (
    <div className={kabuk.shell}>
      <Navbar surface="menu" />
      <div className={`${kabuk.checker} ${kabuk.checkerLeft}`} aria-hidden="true" />
      <div className={`${kabuk.checker} ${kabuk.checkerRight}`} aria-hidden="true" />

      <main className={kabuk.page}>
        <div className={kabuk.content}>

          {/* Üst başlık — navbar Hakkımızda png + kırmızı tek satır alt yazı */}
          <header className={kabuk.header}>
            <Image
              className={kabuk.titlePng}
              src="/navbar/hakkimizda.png"
              width={1669}
              height={229}
              alt="Hakkımızda"
              priority
              sizes="(max-width: 760px) 70vw, 460px"
            />
            <p className={kabuk.subtitle} style={{ color: "var(--primary)", fontFamily: "var(--font-slab-text)", letterSpacing: "0.24em" }}>
              New York&apos;tan Ankara&apos;ya · Have a Choppers
            </p>
          </header>

          {BOLUMLER.map((b, i) => <Zikzak key={i} bolum={b} />)}

        </div>
      </main>

      <Footer variant="menu" />
    </div>
  );
}
