"use client";

/* ═══════════════════════════════════════════════════════════════
   DOĞAL–TAZE–LEZZETLİ  →  "CHOPPERS DUVARI"
   ─────────────────────────────────────────────────────────────
   Anatomi korundu: arkaplan zemin + asimetrik görsel yerleşimi +
   merkezde 3 üst üste kelime.
   Bu projede zemin = duvar.jpg (krem subway-tile kroki), görseller =
   duvara asılı 5 vintage CHOPPERS tablosu (arkaplanları temizlendi).

   KELİMELER — caption kanıtı (#17):
     "Önce doğranır. Sonra karışır. Sonra bambaşka bir şeye dönüşür."
   → DOĞRANIR. / KARIŞIR. / DÖNÜŞÜR.  (işletmenin tekniği = ruhu)

   RENK SIRASI (kırmızı → sarı → mavi) — amblem tablosundaki halka
   sırasının aynısı: kırmızı iç, sarı halka, mavi zemin.
   Ortadaki gold kelime KONTUR yazılır (kimlik.md: gold asla büyük düz
   zemin/dolu değil) — ayrıca dolu-boş-dolu tipografik ritmi kurar.

   ANİMASYON: tablolar çivisine asılır gibi yukarıdan düşüp sallanarak
   oturur (transformOrigin = üst-orta çivi noktası); kelimeler alttan
   yukarı "kesilerek" açılır (chop motifi, hero'daki dilim-reveal'in
   dikey kardeşi).
   MİMARİ: konum wrapper'ı CSS transform ile merkezlenir, GSAP yalnız
   İÇ elemanda (.d-*) oynar → transform çakışması yok.
═══════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TABLOLAR = [
  { key: "poster", src: "/dtl/poster_night.png", w: 700, h: 911,  alt: "Have a Choppers — the night sandwich" },
  { key: "good",   src: "/dtl/good_food.png",    w: 700, h: 974,  alt: "Enjoy Choppers — good food, done right" },
  { key: "carvel", src: "/dtl/carvel.png",       w: 700, h: 866,  alt: "New York sokak arabası" },
  { key: "amblem", src: "/dtl/amblem.png",       w: 700, h: 1064, alt: "Choppers — chopped to perfection, served in paper" },
  { key: "diner",  src: "/dtl/diner.png",        w: 700, h: 1011, alt: "New York diner tezgâhı" },
] as const;

const KELIMELER = [
  { metin: "DOĞRANIR.", renk: "var(--primary)", kontur: false },
  { metin: "KARIŞIR.",  renk: "var(--accent)",  kontur: true  },
  { metin: "DÖNÜŞÜR.",  renk: "var(--navy)",    kontur: false },
];

export default function DogalTazeLezzetli() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    /* Tablolar — çivisine asılıyormuş gibi düşüp sallanarak oturur.
       TEK timeline + TEK ScrollTrigger (her tablo için ayrı trigger yerine):
       aynı elemana bağlı çok sayıda trigger, HMR revert'inde kill sırası
       sorunu çıkarıyordu (ScrollTrigger.refresh → reading 'end'). Sallanma
       yön farkı (i%2) her tabloya ayrı tween'lerle, stagger'lı korunur. */
    const tablolar = gsap.utils.toArray<HTMLElement>(".d-tablo");
    const tlTablo = gsap.timeline({
      scrollTrigger: { trigger: rootRef.current, start: "top 78%", once: true },
    });
    tablolar.forEach((el, i) => {
      const yon = i % 2 ? 1 : -1;
      const at = i * 0.14;
      tlTablo
        .fromTo(el,
          { y: -46, rotation: 4.5 * yon, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", immediateRender: false }, at)
        .to(el, { rotation: -2.2 * yon, duration: 0.34, ease: "power2.inOut" }, at + 0.57)
        .to(el, { rotation: 1.1 * yon,  duration: 0.28, ease: "power2.inOut" }, at + 0.91)
        .to(el, { rotation: 0,          duration: 0.26, ease: "power2.out"   }, at + 1.19);
    });

    /* Kelimeler — alttan yukarı kesilerek açılır (chop) */
    gsap.fromTo(".d-kelime",
      { clipPath: "inset(100% 0 0 0)", y: 22 },
      {
        clipPath: "inset(0% 0 0 0)", y: 0,
        duration: 0.72, ease: "power4.out", stagger: 0.16, immediateRender: false,
        scrollTrigger: { trigger: rootRef.current, start: "top 75%", once: true },
      });

    /* Üst etiket */
    gsap.fromTo(".d-etiket", { opacity: 0, y: 10 },
      { opacity: 0.7, y: 0, duration: 0.7, ease: "power2.out", immediateRender: false,
        scrollTrigger: { trigger: rootRef.current, start: "top 78%", once: true } });
  }, { scope: rootRef });

  /* Konum wrapper'ı — CSS transform ile merkezleme (GSAP buraya dokunmaz) */
  const wrap = (x: string, y: string, w: string): React.CSSProperties => ({
    position: "absolute", left: x, top: y, width: w,
    transform: "translate(-50%, -50%)",
  });

  const Tablo = ({
    idx, x, y, w,
  }: { idx: number; x: string; y: string; w: string }) => {
    const tb = TABLOLAR[idx];
    return (
      <div style={wrap(x, y, w)}>
        <Image
          className="d-tablo w-full h-auto"
          src={tb.src}
          alt={tb.alt}
          width={tb.w}
          height={tb.h}
          sizes="20vw"
          style={{
            transformOrigin: "top center",       /* çivi noktası */
            filter: "drop-shadow(0 14px 22px rgba(43,35,32,0.22))",
            willChange: "transform, opacity",
          }}
        />
      </div>
    );
  };

  return (
    <section
      ref={rootRef}
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: "var(--light)" }}
    >
      {/* ══════ MOBİL — dikey duvar (masaüstü 16:9 poster telefonda 211px'e
         çöküyordu; portrede yeniden kurgu: köşelerde 4 tablo + merkezde büyük
         3 kelime). Tablolar/kelimeler aynı .d-* sınıflarını kullanır → mevcut
         GSAP timeline burayı da sürer. ══════ */}
      <div className="md:hidden relative w-full overflow-hidden"
           style={{ minHeight: "clamp(540px, 84svh, 760px)" }}>
        <Image src="/dtl/duvar.jpg" alt="" fill sizes="100vw"
               className="object-cover object-center" priority={false} />

        {/* köşe tabloları */}
        {[
          { idx: 0, pos: { top: "6%",  left: "5%"  }, w: "31vw" },
          { idx: 3, pos: { top: "5%",  right: "5%" }, w: "26vw" },
          { idx: 1, pos: { bottom: "6%", left: "4%" }, w: "31vw" },
          { idx: 4, pos: { bottom: "5%", right: "3%" }, w: "34vw" },
        ].map(({ idx, pos, w }) => {
          const tb = TABLOLAR[idx];
          return (
            <div key={idx} style={{ position: "absolute", width: w, ...pos }}>
              <Image className="d-tablo w-full h-auto" src={tb.src} alt={tb.alt}
                     width={tb.w} height={tb.h} sizes="34vw"
                     style={{ transformOrigin: "top center",
                              filter: "drop-shadow(0 10px 18px rgba(43,35,32,0.22))",
                              willChange: "transform, opacity" }} />
            </div>
          );
        })}

        {/* merkez — 3 kelime + etiket */}
        <div className="absolute left-1/2 top-1/2 w-[86%] text-center"
             style={{ transform: "translate(-50%,-50%)", zIndex: 5 }}>
          <p className="d-etiket" style={{
            fontFamily: "var(--font-sans)", fontSize: "0.62rem", fontWeight: 700,
            letterSpacing: "0.34em", textTransform: "uppercase", color: "var(--ink)",
            opacity: 0.7, marginBottom: "clamp(0.9rem,3vw,1.4rem)" }}>
            American Style · Chopped Sandwich
          </p>
          {KELIMELER.map((k) => (
            <span key={k.metin} className="d-kelime" style={{
              display: "block", fontFamily: "var(--font-display)",
              fontSize: "clamp(2.6rem, 13.5vw, 4.2rem)", lineHeight: 1.04,
              letterSpacing: "0.01em", willChange: "clip-path, transform",
              ...(k.kontur
                ? { color: "transparent", WebkitTextStroke: "2px var(--accent)" }
                : { color: k.renk }) }}>
              {k.metin}
            </span>
          ))}
        </div>
      </div>

      {/* Duvar sahnesi — tablolar ve kelimeler bu oran içinde konumlanır */}
      <div className="hidden md:block relative w-full" style={{ aspectRatio: "1672 / 941" }}>
        <Image src="/dtl/duvar.jpg" alt="" fill sizes="100vw"
               className="object-cover object-center" priority={false} />

        {/* Sol duvar */}
        <Tablo idx={0} x="var(--d-pos-x,29%)"    y="var(--d-pos-y,32%)"  w="var(--d-pos-w,13%)" />
        <Tablo idx={1} x="var(--d-good-x,14%)"   y="var(--d-good-y,64%)" w="var(--d-good-w,13.5%)" />
        {/* Aksan — simetriyi kıran tek eleman */}
        <Tablo idx={2} x="var(--d-car-x,34.5%)"  y="var(--d-car-y,73%)"  w="var(--d-car-w,11.5%)" />

        {/* Sağ duvar */}
        <Tablo idx={3} x="var(--d-amb-x,81%)"    y="var(--d-amb-y,31%)"  w="var(--d-amb-w,9.5%)" />
        <Tablo idx={4} x="var(--d-din-x,72%)"    y="var(--d-din-y,66.5%)" w="var(--d-din-w,15.5%)" />

        {/* Merkez — 3 üst üste kelime */}
        <div
          style={{
            ...wrap("50%", "48%", "var(--d-kel-w,34%)"),
            textAlign: "center",
            zIndex: 5,
          }}
        >
          <p
            className="d-etiket"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(0.5rem, 0.72vw, 0.68rem)",
              fontWeight: 700,
              letterSpacing: "0.42em",
              textTransform: "uppercase",
              color: "var(--ink)",
              opacity: 0.7,
              marginBottom: "clamp(0.6rem, 1.6vw, 1.4rem)",
            }}
          >
            American Style · Chopped Sandwich
          </p>

          {KELIMELER.map((k) => (
            <span
              key={k.metin}
              className="d-kelime"
              style={{
                display: "block",
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.9rem, 5.2vw, 6.2rem)",
                lineHeight: 1.02,
                letterSpacing: "0.01em",
                willChange: "clip-path, transform",
                ...(k.kontur
                  ? {
                      color: "transparent",
                      WebkitTextStroke: "clamp(1.2px, 0.22vw, 3.4px) var(--accent)",
                    }
                  : { color: k.renk }),
              }}
            >
              {k.metin}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
