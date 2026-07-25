"use client";

/* ═══════════════════════════════════════════════════════════════
   FLEX A — Öne Çıkan Lezzetler (başlıksız)
   ─────────────────────────────────────────────────────────────
   Sıra ile kaydırılabilir 4 sandviç. Her sandviç bir renk dünyası:
   "no" serisi → MAVİ zemin (kırmızı logo + mavi çember),
   diğerleri   → KIRMIZI zemin (sarı logo + kırmızı çember).

   Kompozisyon (dikey): logo → "REAL NEW YORKERS HABIT" → sandviç
   (sağ-üst köşesine ÇAKIŞIK dairesel damga) → açıklama.

   Animasyon (tek GSAP timeline / geçiş, süre T):
   · Sandviç: mevcut hafif küçülüp (scale) kayarak (slide) bir yandan
     çıkar; yeni sandviç karşı yandan hafif küçük girip merkeze gelene
     kadar büyür.
   · Çember: sandviçle birlikte KAYAR ama ölçekten etkilenmez → boyutu
     sabit kalır, hep sandviçin sağ-üstünde çakışık durur.
   · Zemin + logo: geçişle EŞ ZAMANLI opacity ile çapraz geçer.
   · Açıklama: KAYMAZ — mevcut merkezinden 0'a küçülür (T/2), bitince
     yeni 0'dan merkezde büyür (T/2). Toplam = T (sandviç ortaya gelme).

   Mimari: konum wrapper'ı CSS transform (translate -50%) taşır; GSAP
   ayrı katmanları animasyonlar (slide ≠ scale) → transform çakışması yok.
═══════════════════════════════════════════════════════════════ */

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";

type Renk = "red" | "blue";
type Urun = {
  ad: string;
  sandvic: string; sw: [number, number];
  aciklama: string; ds: [number, number];
  dsk: number;   // açıklama render çarpanı → gövde harf boyutu tüm kartlarda eşit
  renk: Renk;
  href: string;
};

/* Sıra: bir kırmızı bir mavi (K-M-K-M). Amiral "The New Yorker" açar.
   dsk: PNG içi gövde-satır yüksekliği ölçülüp (imgH/gövde) bacon=1.0'a
   normalize edildi → hepsinde gövde metni ~aynı px'e render olur. */
const URUNLER: Urun[] = [
  { ad: "The New Yorker",         sandvic: "/flexa/sw_newyorker.png", sw: [860, 891],  aciklama: "/flexa/desc_newyorker.png", ds: [1017, 324], dsk: 0.852, renk: "red",  href: "/menu#hot-chops" },
  { ad: "No.1 Chopped Pepperoni", sandvic: "/flexa/sw_pepperoni.png", sw: [648, 663],  aciklama: "/flexa/desc_pepperoni.png", ds: [1101, 179], dsk: 0.698, renk: "blue", href: "/menu#cold-cuts" },
  { ad: "Sloppy Joe",             sandvic: "/flexa/sw_sloppyjoe.png", sw: [902, 728],  aciklama: "/flexa/desc_sloppyjoe.png", ds: [473, 67],   dsk: 0.308, renk: "red",  href: "/menu#hot-chops" },
  { ad: "No.2 Chopped Bacon",     sandvic: "/flexa/sw_bacon.png",     sw: [720, 1310], aciklama: "/flexa/desc_bacon.png",     ds: [912, 357],  dsk: 1.0,   renk: "blue", href: "/menu#cold-cuts" },
];
const DS_BASE = "var(--flexa-ds-base,clamp(84px,13vh,122px))"; // bacon (dsk=1) yüksekliği
const N = URUNLER.length;

const T = 0.72;      // geçiş süresi (sn)
const SMALL = 0.8;   // kayarken sandviç küçülme oranı

export default function FlexA() {
  const cur = useRef(0);
  const busy = useRef(false);
  const [aktif, setAktif] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const wheelLock = useRef(false);

  const slideRefs = useRef<(HTMLDivElement | null)[]>([]); // xPercent + opacity
  const scaleRefs = useRef<(HTMLDivElement | null)[]>([]); // scale (yalnız sandviç)
  const dsRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bgRefs = useRef<Record<Renk, HTMLDivElement | null>>({ red: null, blue: null });
  const logoRefs = useRef<Record<Renk, HTMLDivElement | null>>({ red: null, blue: null });

  // ── ilk durum
  useEffect(() => {
    const c = cur.current;
    const renk = URUNLER[c].renk;
    slideRefs.current.forEach((el, i) => gsap.set(el, { xPercent: 0, opacity: i === c ? 1 : 0 }));
    scaleRefs.current.forEach((el, i) => gsap.set(el, { scale: i === c ? 1 : SMALL }));
    dsRefs.current.forEach((el, i) => gsap.set(el, { scale: i === c ? 1 : 0, opacity: i === c ? 1 : 0 }));
    (["red", "blue"] as Renk[]).forEach((r) => {
      gsap.set(bgRefs.current[r], { opacity: r === renk ? 1 : 0 });
      gsap.set(logoRefs.current[r], { opacity: r === renk ? 1 : 0 });
    });
  }, []);

  const goTo = (hedef: number, yon: number) => {
    if (busy.current || hedef === cur.current) return;
    const eski = cur.current;
    busy.current = true;
    setAktif(hedef);

    const eskiRenk = URUNLER[eski].renk;
    const yeniRenk = URUNLER[hedef].renk;
    // ekranı tam temizleyecek mesafe (opacity YOK — saf kayma)
    const W = (typeof window !== "undefined" ? window.innerWidth : 1280) * 1.15;
    const cikisX = yon > 0 ? -W : W;   // yon>0 sonraki: eski SOLDAN çıkar
    const girisX = yon > 0 ? W : -W;   // yeni karşı kenardan (SAĞDAN) girer

    const tl = gsap.timeline({ onComplete: () => { cur.current = hedef; busy.current = false; } });

    // sandviç kayma — kenardan tamamen çıkar / karşı kenardan girer, opacity kullanılmaz
    gsap.set(slideRefs.current[eski], { opacity: 1 });
    tl.to(slideRefs.current[eski], { x: cikisX, duration: T, ease: "power2.inOut" }, 0)
      .set(slideRefs.current[eski], { x: 0, opacity: 0 });   // ekran dışında anında parkla
    gsap.set(slideRefs.current[hedef], { x: girisX, opacity: 1 });
    tl.to(slideRefs.current[hedef], { x: 0, duration: T, ease: "power2.out" }, 0);
    // sandviç ölçek (çemberi etkilemez)
    tl.to(scaleRefs.current[eski], { scale: SMALL, duration: T, ease: "power2.inOut" }, 0);
    gsap.set(scaleRefs.current[hedef], { scale: SMALL });
    tl.to(scaleRefs.current[hedef], { scale: 1, duration: T, ease: "power2.out" }, 0);

    // zemin + logo çapraz geçiş
    if (eskiRenk !== yeniRenk) {
      tl.to(bgRefs.current[eskiRenk], { opacity: 0, duration: T, ease: "power1.inOut" }, 0);
      tl.to(bgRefs.current[yeniRenk], { opacity: 1, duration: T, ease: "power1.inOut" }, 0);
      tl.to(logoRefs.current[eskiRenk], { opacity: 0, duration: T, ease: "power1.inOut" }, 0);
      tl.to(logoRefs.current[yeniRenk], { opacity: 1, duration: T, ease: "power1.inOut" }, 0);
    }

    // açıklama: mevcut 0'a (T/2) → bitince yeni 0'dan (T/2)
    gsap.set(dsRefs.current[hedef], { scale: 0, opacity: 0 });
    tl.to(dsRefs.current[eski], { scale: 0, opacity: 0, duration: T / 2, ease: "power2.in" }, 0);
    tl.to(dsRefs.current[hedef], { scale: 1, opacity: 1, duration: T / 2, ease: "back.out(1.7)" }, T / 2);
  };

  const ilerle = (adim: number) => goTo(((cur.current + adim) % N + N) % N, adim);

  // sürükleme
  const dragX = useRef(0);
  const dragging = useRef(false);
  const dragMoved = useRef(false);
  const onDown = (e: React.PointerEvent) => {
    dragging.current = true;
    dragMoved.current = false;
    dragX.current = e.clientX;
  };
  const onMove = (e: React.PointerEvent) => {
    if (dragging.current && Math.abs(e.clientX - dragX.current) > 8) dragMoved.current = true;
  };
  const onUp = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    dragging.current = false;
    const d = e.clientX - dragX.current;
    if (Math.abs(d) > 45) ilerle(d < 0 ? 1 : -1);
    window.setTimeout(() => { dragMoved.current = false; }, 0);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") ilerle(1);
      else if (e.key === "ArrowLeft") ilerle(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // touchpad iki-parmak yatay kaydırma (wheel deltaX) — sonsuz, yön hassasiyetli
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // dikey scroll'a karışma
      e.preventDefault();
      if (wheelLock.current || Math.abs(e.deltaX) < 18) return;
      wheelLock.current = true;
      ilerle(e.deltaX > 0 ? 1 : -1);
      setTimeout(() => { wheelLock.current = false; }, T * 1000 + 130);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden select-none"
      style={{ minHeight: "100svh", touchAction: "pan-y" }}
      onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
    >
      <style>{"@keyframes flexaSpin{to{transform:rotate(360deg)}}"}</style>
      {/* zemin katmanları */}
      {(["red", "blue"] as Renk[]).map((r) => (
        <div key={r} ref={(el) => { bgRefs.current[r] = el; }} className="absolute inset-0" style={{ opacity: r === URUNLER[0].renk ? 1 : 0 }}>
          <Image src={r === "red" ? "/flexa/bg_red.jpg" : "/flexa/bg_blue.jpg"} alt="" fill priority={r === "red"} sizes="100vw" style={{ objectFit: "cover" }} />
        </div>
      ))}

      <div className="relative z-10 flex flex-col items-center justify-between"
        style={{ minHeight: "100svh", paddingTop: "clamp(5.5rem,12vh,7.5rem)", paddingBottom: "clamp(1.5rem,4vh,3rem)" }}>

        {/* logo + habit */}
        <div className="relative flex flex-col items-center" style={{ gap: "clamp(0.5rem,1.4vh,1rem)" }}>
          <div className="relative" style={{ height: "var(--flexa-logo-h,clamp(66px,8vw,116px))", aspectRatio: "1019/450" }}>
            {(["red", "blue"] as Renk[]).map((r) => (
              <div key={r} ref={(el) => { logoRefs.current[r] = el; }} className="absolute inset-0 flex items-center justify-center" style={{ opacity: r === URUNLER[0].renk ? 1 : 0 }}>
                <Image src={r === "red" ? "/flexa/logo_yellow.png" : "/flexa/logo_red.png"} alt="New York Choppers"
                  width={r === "red" ? 416 : 1019} height={r === "red" ? 184 : 450} sizes="300px" style={{ height: "100%", width: "auto", objectFit: "contain" }} priority />
              </div>
            ))}
          </div>
          <Image src="/flexa/habit.png" alt="Real New Yorkers Habit" width={1166} height={272}
            sizes="(max-width: 768px) 70vw, 240px"
            style={{ height: "var(--flexa-habit-h,clamp(26px,3.4vw,50px))", width: "auto" }} priority />
        </div>

        {/* sandviç sahnesi */}
        <div className="relative w-full flex items-center justify-center" style={{ height: "var(--flexa-sw-h,clamp(270px,47vh,486px))" }}>
          {URUNLER.map((u, i) => (
            <div
              key={i}
              className="absolute left-1/2 top-1/2"
              style={{ transform: "translate(-50%,-50%)", pointerEvents: i === aktif ? "auto" : "none" }}
            >
              {/* slide katmanı (xPercent+opacity) — inline-block, sandviç boyutuna sarılır */}
              <div
                ref={(el) => { slideRefs.current[i] = el; }}
                className="relative inline-block will-change-transform"
                style={{ opacity: i === 0 ? 1 : 0, pointerEvents: i === aktif ? "auto" : "none" }}
              >
                {/* scale katmanı (yalnız sandviç küçülür/büyür) */}
                <div ref={(el) => { scaleRefs.current[i] = el; }} className="will-change-transform">
                  <Link href={u.href} aria-label={`${u.ad} ürününü menüde görüntüle`} draggable={false}
                    tabIndex={i === aktif ? 0 : -1}
                    onClick={(event) => { if (dragMoved.current) event.preventDefault(); }}
                    className="block cursor-pointer transition-[filter] duration-300 hover:brightness-110">
                    <Image src={u.sandvic} alt={u.ad} width={u.sw[0]} height={u.sw[1]} draggable={false} sizes="(max-width:768px) 86vw, 620px"
                      style={{ display: "block", height: "var(--flexa-sw-h,clamp(270px,47vh,486px))", width: "auto", maxWidth: "86vw", objectFit: "contain",
                               filter: "drop-shadow(0 22px 30px rgba(0,0,0,0.35))" }} priority={i === 0} />
                  </Link>
                </div>
                {/* çember — SOL-üst köşeye çakışık, SABİT boyut (scale dışında), kendi ekseninde döner */}
                <div className="absolute pointer-events-none"
                  style={{ top: "var(--flexa-circ-top,-5%)", left: "var(--flexa-circ-left,-3%)", width: "var(--flexa-circ-w,clamp(74px,9vw,124px))", aspectRatio: "1" }}>
                  <Image src={u.renk === "red" ? "/flexa/circle_blue.png" : "/flexa/circle_red.png"} alt="" width={970} height={970} sizes="140px"
                    style={{ width: "100%", height: "auto", animation: "flexaSpin 18s linear infinite" }} />
                </div>
              </div>
            </div>
          ))}

          {[
            { direction: -1, label: "Önceki lezzet", side: "left" },
            { direction: 1, label: "Sonraki lezzet", side: "right" },
          ].map(({ direction, label, side }) => (
            <button
              key={side}
              type="button"
              aria-label={label}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => ilerle(direction)}
              className="absolute z-30 flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 hover:scale-110 active:scale-95 md:h-14 md:w-14"
              style={{
                [side]: "clamp(0.85rem, 4vw, 4rem)",
                backgroundColor: "rgba(239,228,206,0.94)",
                border: "2px solid rgba(118,18,12,0.72)",
                color: "var(--navy)",
                boxShadow: "0 8px 22px rgba(0,0,0,0.22)",
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                style={{ transform: direction < 0 ? "rotate(180deg)" : "none" }}
              >
                <path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>

        {/* açıklama sahnesi — her PNG gövde-harfi eşit olacak yükseklikte (dsk) */}
        <div className="relative w-full flex items-center justify-center" style={{ height: DS_BASE }}>
          {URUNLER.map((u, i) => (
            <div key={i} className="absolute left-1/2 top-1/2 flex items-center justify-center" style={{ transform: "translate(-50%,-50%)" }}>
              <div ref={(el) => { dsRefs.current[i] = el; }} className="will-change-transform" style={{ opacity: i === 0 ? 1 : 0, transformOrigin: "center center" }}>
                <Image src={u.aciklama} alt={u.ad} width={u.ds[0]} height={u.ds[1]}
                  sizes="(max-width: 768px) 86vw, 640px"
                  style={{ height: `calc(${DS_BASE} * ${u.dsk})`, width: "auto", maxWidth: "86vw", objectFit: "contain" }} />
              </div>
            </div>
          ))}
        </div>

        {/* noktalar */}
        <div className="flex gap-2.5 mt-2">
          {URUNLER.map((_, i) => {
            const fwd = ((i - cur.current) % N + N) % N;
            return (
              <button key={i} aria-label={URUNLER[i].ad} onClick={() => ilerle(fwd <= N / 2 ? fwd : fwd - N)}
                style={{ width: i === aktif ? 26 : 9, height: 9, borderRadius: 6,
                         backgroundColor: i === aktif ? "#e1decc" : "rgba(225,222,204,0.35)",
                         border: "none", cursor: "pointer", padding: 0, transition: "all 280ms ease" }} />
            );
          })}
        </div>
      </div>
    </section>
  );
}
