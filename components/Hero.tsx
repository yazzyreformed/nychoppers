"use client";

/*
  Hero — New York Choppers
  Afiş-sahne (bg üste dayalı) + 5 element; konumlar 1-2-3-birlesik.jpg'den PİKSEL ölçüm.
  Alt krem boşlukta: "named not after a technique..."

  ANİMASYONLAR (kullanıcı briefi + kimlik.md motifleri):
   · ONLY THE BEST → "chop reveal": yazı dikey dilimlere doğranıp parça parça yerine düşer
   · SOL CHOPPERS   → ekranın solundan kayar, yerine oturmadan sağ-sol-sağ zıpır salınım
   · ÇEMBER         → kendi ekseninde sonsuz döner (logo ortada sabit)
   · NYC            → merkezden 0'dan büyür, sonra periyodik nabız
  Konum wrapper'ı CSS transform ile merkezlenir; GSAP yalnız İÇ elemanda oynar
  (havuz kuralı: GSAP x/scale, CSS transform'u ezer → çakışmayı böyle önlüyoruz).
*/

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const EL = {
  sol:    { src: "/hero/sol_ny_choppers.png", w: 1024, h: 1515, alt: "New York Choppers" },
  cember: { src: "/hero/cember.png",          w: 970,  h: 971,  alt: "American Style Chopped Sandwiches" },
  logo:   { src: "/hero/logo_choppers.png",   w: 895,  h: 874,  alt: "Choppers" },
  only:   { src: "/hero/only_the_best.png",   w: 1615, h: 344,  alt: "Only the best, taste the best" },
  named:  { src: "/hero/named_after.png",     w: 2430, h: 81,   alt: "named not after a technique, but after the people who carry it" },
  nyc:    { src: "/hero/nyc.png",             w: 987,  h: 776,  alt: "NYC" },
};

/* ONLY yazısının kaç dikey dilime "chop"lanacağı */
const SLICES = 15;

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    /* ── Giriş timeline ── */
    const tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.2 });

    /* ONLY — chop reveal: dilimler sırayla yukarıdan düşer (doğrama motifi) */
    tl.fromTo(".a-slice",
      { yPercent: -125, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.6, ease: "power4.out", stagger: 0.038 }, 0);

    /* SOL — ekranın SOLUNDAN kayıp gelir, yerine zıpır salınımla oturur */
    tl.fromTo(".a-sol",
      { x: "-48vw", opacity: 0 },
      { x: "2.4vw", opacity: 1, duration: 1.05, ease: "power3.out" }, 0.25)
      .to(".a-sol", { x: "-1.4vw", duration: 0.30, ease: "power2.inOut" })
      .to(".a-sol", { x: "0.8vw",  duration: 0.24, ease: "power2.inOut" })
      .to(".a-sol", { x: "0vw",    duration: 0.20, ease: "power2.out" });

    /* ÇEMBER + LOGO — belirir */
    tl.fromTo(".a-cem",  { scale: 0.82, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8 }, 0.5)
      .fromTo(".a-logo", { scale: 0.8,  opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7 }, 0.62);

    /* NYC — merkezden 0'dan büyür */
    tl.fromTo(".a-nyc",
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.75, ease: "back.out(1.5)" }, 0.85);

    /* NAMED (alt) — sakin fade-up */
    tl.fromTo(".a-named", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 1.0);

    /* ── Sürekli döngüler ── */
    /* Çember kendi ekseninde döner (dekoratif loop → linear) */
    gsap.to(".a-cem", { rotation: 360, duration: 34, repeat: -1, ease: "none" });

    /* NYC nabız — sakin, okunaklı ve kesintisiz bir nefes ritmi. */
    gsap.to(".a-nyc", {
      scale: 1.13,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 1.8,
    });
  }, { scope: rootRef });

  /* Konum wrapper'ı — CSS transform ile merkezleme (GSAP buraya dokunmaz) */
  const wrap = (x: string, y: string, w: string): React.CSSProperties => ({
    position: "absolute", left: x, top: y, width: w,
    transform: "translate(-50%, -50%)",
  });

  return (
    <section ref={rootRef} className="relative w-full flex flex-col overflow-hidden md:min-h-screen"
             style={{ backgroundColor: "var(--light)" }}>

      {/* ══════════════════ MOBİL AFİŞ (portre) ══════════════════
         Masaüstü poster (1944×809) telefonda ince şeride çöküyordu; mobil için
         ayrı dikey kompozisyon. Animasyonlar CSS keyframe (JS timeline'a bağlı
         değil) → her telefonda garantili akar; reduced-motion'da son kareye
         oturur. */}
      <div className="md:hidden relative w-full overflow-hidden"
           style={{ minHeight: "calc(100svh - 64px)" }}>
        {/* Mutfak sahnesi — TAM EKRAN net arka fon (diner çizimi). Üst/alt hafif
           krem degrade → afiş yazıları okunur, orta bölümde sahne net görünür. */}
        <div className="absolute inset-0" aria-hidden="true">
          <Image src="/hero/bg.png" alt="" fill priority sizes="100vw"
                 className="object-cover" style={{ objectPosition: "50% 42%" }} />
          <div className="absolute inset-0" style={{
            background:
              "linear-gradient(180deg, rgba(225,222,204,0.60) 0%, rgba(225,222,204,0.18) 26%, rgba(225,222,204,0.16) 60%, rgba(225,222,204,0.82) 100%)",
          }} />
        </div>

        {/* İçerik — ekranı üstten alta doldurur (justify-between) */}
        <div className="relative z-10 flex flex-col items-center justify-between text-center"
             style={{ minHeight: "calc(100svh - 64px)", paddingTop: "84px", paddingBottom: "clamp(1.4rem,5vw,2.2rem)", paddingLeft: "1.25rem", paddingRight: "1.25rem" }}>

          {/* ÜST — ONLY THE BEST */}
          <Image className="hm hm-only" src={EL.only.src} alt={EL.only.alt}
                 width={EL.only.w} height={EL.only.h} priority sizes="(max-width: 767px) 80vw, 380px"
                 style={{ width: "min(80vw, 380px)", height: "auto",
                          filter: "drop-shadow(0 2px 10px rgba(225,222,204,0.85))" }} />

          {/* ORTA — New York Choppers lockup + dönen çember/rozet */}
          <div className="flex flex-col items-center" style={{ gap: "clamp(1rem,4vw,1.8rem)" }}>
            {/* Kırpılmış wordmark (şeffaf dolgu atıldı → yazı kutuyu verimli
               doldurur, sahne üzerinde net okunur). */}
            <Image className="hm hm-sol" src="/hero/sol_trim.png" alt={EL.sol.alt}
                   width={1016} height={448} priority sizes="(max-width: 767px) 78vw, 340px"
                   style={{ width: "min(78vw, 340px)", height: "auto",
                            filter: "drop-shadow(0 4px 14px rgba(43,35,32,0.32))" }} />

            <div className="relative hm hm-badge" style={{ width: "min(34vw, 158px)", aspectRatio: "1" }}>
              <Image className="hm-cem-spin absolute inset-0" src={EL.cember.src} alt={EL.cember.alt}
                     width={EL.cember.w} height={EL.cember.h} sizes="(max-width: 767px) 34vw, 158px"
                     style={{ width: "100%", height: "auto",
                              filter: "drop-shadow(0 4px 12px rgba(43,35,32,0.3))" }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <Image src={EL.logo.src} alt={EL.logo.alt} width={EL.logo.w} height={EL.logo.h} sizes="110px"
                       style={{ width: "62%", height: "auto" }} />
              </div>
            </div>
          </div>

          {/* ALT — NYC + tagline */}
          <div className="flex flex-col items-center" style={{ gap: "clamp(0.7rem,2.6vw,1.15rem)" }}>
            <Image className="hm hm-nyc" src={EL.nyc.src} alt={EL.nyc.alt}
                   width={EL.nyc.w} height={EL.nyc.h} sizes="(max-width: 767px) 20vw, 92px"
                   style={{ width: "min(20vw, 92px)", height: "auto",
                            filter: "drop-shadow(0 4px 12px rgba(43,35,32,0.3))" }} />
            <Image className="hm hm-named" src={EL.named.src} alt={EL.named.alt}
                   width={EL.named.w} height={EL.named.h} sizes="(max-width: 767px) 88vw, 440px"
                   style={{ width: "min(88vw, 440px)", height: "auto",
                            filter: "drop-shadow(0 2px 8px rgba(225,222,204,0.9))" }} />
          </div>
        </div>

        {/* global: styled-jsx scoped sınıfları Next <Image>'a eklemiyor →
           .hm-* kuralları eşleşsin diye global. Adlar bu bileşene özgü. */}
        <style jsx global>{`
          .hm { will-change: transform, opacity; animation-fill-mode: both; }
          .hm-only  { animation: hmDrop 0.7s cubic-bezier(0.16,1,0.3,1) 0.15s both; }
          .hm-sol   { animation: hmSlideL 0.9s cubic-bezier(0.16,1,0.3,1) 0.32s both; }
          .hm-badge { animation: hmPop 0.7s cubic-bezier(0.34,1.56,0.64,1) 0.5s both; }
          .hm-nyc   { animation: hmPop 0.7s cubic-bezier(0.34,1.56,0.64,1) 0.66s both,
                                  hmPulse 2.6s ease-in-out 1.6s infinite; }
          .hm-named { animation: hmFadeUp 0.8s ease-out 0.8s both; }
          .hm-cem-spin { animation: hmSpin 34s linear infinite; transform-origin: center; }

          @keyframes hmDrop   { from { transform: translateY(-120%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
          @keyframes hmSlideL { from { transform: translateX(-56vw); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
          @keyframes hmPop    { from { transform: scale(0.4); opacity: 0; } to { transform: scale(1); opacity: 1; } }
          @keyframes hmFadeUp { from { transform: translateY(16px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
          @keyframes hmSpin   { to { transform: rotate(360deg); } }
          @keyframes hmPulse  { 0%,100% { transform: scale(1); } 50% { transform: scale(1.12); } }

          @media (prefers-reduced-motion: reduce) {
            .hm, .hm-cem-spin { animation: none !important; opacity: 1 !important; transform: none !important; }
          }
        `}</style>
      </div>

      {/* ══════════════════ MASAÜSTÜ AFİŞ (poster) ══════════════════ */}
      <div className="hidden md:flex md:flex-col md:flex-1 md:min-h-screen">
      {/* Afiş-sahne — EN ÜSTE dayalı */}
      <div className="relative w-full shrink-0" style={{ aspectRatio: "1944 / 809" }}>
        <Image src="/hero/bg.png" alt="" fill priority sizes="100vw"
               className="object-cover object-center" />

        {/* SOL — New York Choppers (sağdan kayarak + salınım) */}
        <div style={wrap("var(--h-sol-x,16.4%)", "var(--h-sol-y,47%)", "var(--h-sol-w,27.8%)")}>
          <Image className="a-sol w-full h-auto" src={EL.sol.src} alt={EL.sol.alt}
                 width={EL.sol.w} height={EL.sol.h} priority sizes="28vw" />
        </div>

        {/* SAĞ — çember (sonsuz döner) */}
        <div style={wrap("var(--h-cem-x,83.3%)", "var(--h-cem-y,48.5%)", "var(--h-cem-w,13.5%)")}>
          <Image className="a-cem w-full h-auto" src={EL.cember.src} alt={EL.cember.alt}
                 width={EL.cember.w} height={EL.cember.h} priority sizes="14vw" />
        </div>
        {/* SAĞ — CHOPPERS (çemberin ortasında sabit) */}
        <div style={wrap("var(--h-logo-x,83.3%)", "var(--h-logo-y,48%)", "var(--h-logo-w,8.7%)")}>
          <Image className="a-logo w-full h-auto" src={EL.logo.src} alt={EL.logo.alt}
                 width={EL.logo.w} height={EL.logo.h} priority sizes="9vw" />
        </div>

        {/* ÜST ORTA — ONLY THE BEST (dikey dilimlere chop'lanıp düşer) */}
        <div style={wrap("var(--h-only-x,50%)", "var(--h-only-y,19.8%)", "var(--h-only-w,24.7%)")}>
          <div className="relative w-full" style={{ aspectRatio: `${EL.only.w} / ${EL.only.h}` }}>
            {Array.from({ length: SLICES }).map((_, i) => (
              <div
                key={i}
                className="a-slice absolute inset-0"
                style={{
                  /* sağ kenar hafif taşırılır → dilim sınırında subpixel boşluk kalmaz */
                  clipPath: `inset(0 ${Math.max(0, 100 - ((i + 1) * 100) / SLICES - 0.3)}% 0 ${(i * 100) / SLICES}%)`,
                  willChange: "transform, opacity",
                }}
              >
                <Image src={EL.only.src} alt={i === 0 ? EL.only.alt : ""} fill
                       sizes="30vw" priority className="object-contain" />
              </div>
            ))}
          </div>
        </div>

        {/* ALT ORTA — NYC (0'dan büyür + nabız) */}
        <div style={wrap("var(--h-nyc-x,49.9%)", "var(--h-nyc-y,85.9%)", "var(--h-nyc-w,6.6%)")}>
          <Image className="a-nyc w-full h-auto" src={EL.nyc.src} alt={EL.nyc.alt}
                 width={EL.nyc.w} height={EL.nyc.h} sizes="7vw" />
        </div>
      </div>

      {/* Alt bant — named not after... */}
      <div
        className="flex-1 flex items-center justify-center px-6"
        style={{
          backgroundImage: 'url("/afis-scroll/sahne-1/zemin.png")',
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <Image className="a-named" src={EL.named.src} alt={EL.named.alt}
               width={EL.named.w} height={EL.named.h} sizes="(max-width: 2250px) 40vw, 900px"
               style={{ width: "var(--h-named-w, 40%)", height: "auto", maxWidth: "900px" }} />
      </div>
      </div>{/* /masaüstü afiş */}
    </section>
  );
}
