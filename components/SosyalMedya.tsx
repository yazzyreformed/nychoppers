"use client";

/* ═══════════════════════════════════════════════════════════════
   SosyalMedya — "instant film / koyu duvar" derisi
   Carousel mantığı (virtualRel/getTransform/wheel/drag/count) korunur;
   deri: marka koyu zemin (--ink), videolara krem film-çerçeve (polaroid),
   caption polaroid'in alt boşluğunda KIRMIZI, başlık/dots cream+gold.
═══════════════════════════════════════════════════════════════ */

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import CONFIG from "@/lib/config";

const SLIDES =
  CONFIG.sosyalMedya.videolar.length > 0
    ? CONFIG.sosyalMedya.videolar
    : CONFIG.sosyalMedya.placeholderRenkler;
const IS_PLACEHOLDER = CONFIG.sosyalMedya.videolar.length === 0;

/* Video posteri — ffmpeg ile üretilen ilk-kare jpg (public/reels/posters).
   Poster anında görünür; ağır mp4 yalnız aktif/komşu slaytta yüklenir. */
const POSTER = (mp4: string) =>
  mp4.replace("/reels/", "/reels/posters/").replace(/\.mp4$/, ".jpg");

/* Dairesel komşuluk — |a-b| ama iki uçtan sarmalı da sayar (son↔ilk). */
function yakinMi(i: number, cur: number, total: number, span = 1): boolean {
  const d = Math.abs(i - cur);
  return Math.min(d, total - d) <= span;
}

/* Bölüm görüş alanına yaklaşınca (bir ekran öncesinden) "arm" olur; o ana
   kadar hiçbir mp4 indirilmez (sayfa çok altındaki bu bölüm ilk yükte ~11MB
   video çekmesin). Bir kez arm olunca kalıcıdır. */
function useYaklastiMi<T extends HTMLElement>(ref: React.RefObject<T | null>) {
  const [arm, setArm] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || arm) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setArm(true);
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, arm]);
  return arm;
}
const TOTAL = SLIDES.length;
const YAZLAR = CONFIG.sosyalMedya.yazılar;
const PREVIEW_TIME = 1.0;

const CENTER_VW = 15;
const SIDE_VW   = 12;
const GAP_VW    = 0.8;
const LABEL_H   = 40;

const ESPRESSO = "var(--navy)";  // section zemini — marka lacivedi (#054467)
const PAPER    = "#e7e1cf";
const GOLD     = "var(--accent)";

function virtualRel(real: number, cur: number, total: number): number {
  const mod = ((cur % total) + total) % total;
  const off = real - mod;
  const norm = ((off % total) + total) % total;
  return norm > total / 2 ? norm - total : norm;
}
function getTransform(i: number, cur: number, total: number): string {
  const rel = virtualRel(i, cur, total);
  const n = Math.abs(rel), s = Math.sign(rel);
  if (n === 0) return "translateX(-50%)";
  const offset = s * (n * (SIDE_VW + GAP_VW) + (CENTER_VW - SIDE_VW) / 2);
  return `translateX(calc(-50% + ${offset}vw))`;
}

/* Film-çerçeve: krem passe-partout + video; polaroid'in alt boşluğuna
   caption KIRMIZI metinle yazılır (yalnız merkez slaytta). */
function FilmCerceve({ children, isCenter, caption }: {
  children: React.ReactNode; isCenter: boolean; caption?: string;
}) {
  return (
    <div style={{
      width: "100%",
      backgroundColor: PAPER,
      padding: isCenter ? "10px 10px 8px" : "7px 7px 16px",
      borderRadius: "4px",
      boxShadow: isCenter ? "0 22px 55px rgba(0,0,0,0.5)" : "0 6px 20px rgba(0,0,0,0.32)",
      transition: "box-shadow 400ms ease, padding 400ms ease",
    }}>
      <div style={{ width: "100%", aspectRatio: "9/16", borderRadius: "2px", overflow: "hidden", backgroundColor: "#000" }}>
        {children}
      </div>
      {/* Polaroid alt boşluğu — kırmızı açıklama (yalnız merkez) */}
      <div style={{
        minHeight: isCenter ? LABEL_H : 0,
        padding: isCenter ? "9px 6px 3px" : 0,
        fontFamily: "var(--font-sans)",
        color: "var(--primary)",
        fontWeight: 700,
        fontSize: "0.66rem",
        lineHeight: 1.3,
        letterSpacing: "0.01em",
        textAlign: "center",
        display: "-webkit-box",
        WebkitLineClamp: 2,
        WebkitBoxOrient: "vertical" as const,
        overflow: "hidden",
        opacity: isCenter ? 1 : 0,
        transition: "opacity 400ms ease",
      }}>
        {isCenter ? (caption ?? "") : ""}
      </div>
    </div>
  );
}

function VideoYuvasi({
  slide, isActive, load, videoRef, onEnded,
}: {
  slide: string; isActive: boolean; load: boolean;
  videoRef?: React.RefCallback<HTMLVideoElement>; onEnded?: () => void;
}) {
  if (IS_PLACEHOLDER) {
    return <div className="w-full h-full" style={{ backgroundColor: slide }} />;
  }
  const poster = POSTER(slide);
  /* Uzaktaki slaytlar: yalnız poster (mp4 indirilmez) → ilk yük ~30MB'den
     yalnız görünen kare(ler)e düşer. Yakına gelince <video> mount olur. */
  if (!load) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={poster} alt="" loading="lazy" decoding="async"
           className="w-full h-full object-cover" draggable={false} />
    );
  }
  return (
    <video
      ref={videoRef} src={slide} poster={poster}
      muted playsInline preload={isActive ? "auto" : "metadata"}
      onLoadedData={(e) => {
        const v = e.currentTarget;
        if (!isActive && v.paused) v.currentTime = PREVIEW_TIME;
      }}
      onEnded={onEnded}
      className="w-full h-full object-cover"
    />
  );
}

function Baslik() {
  return (
    <div className="container mx-auto px-6 text-center mb-10">
      <p className="text-[10px] tracking-[0.45em] uppercase mb-3 font-bold"
        style={{ fontFamily: "var(--font-sans)", color: GOLD }}>
        Sosyal Medya
      </p>
      <Image
        src="/yazilar/bizi_takip_edin_v2.png"
        alt="Bizi takip edin"
        width={2120}
        height={353}
        sizes="(max-width: 768px) 90vw, 720px"
        priority
        /* title-case PNG → cap-height eşitlemesi için misafir başlığının ×1.20'si
           (misafir all-caps; eşit kutuda misafir daha büyük görünüyordu) */
        style={{ height: "clamp(2.57rem, 6.43vw, 5.14rem)", width: "auto", maxWidth: "90%", margin: "0 auto 0.75rem" }}
      />
      <a href={CONFIG.sosyalMedya.instagramUrl} target="_blank" rel="noopener noreferrer"
        className="text-[11px] tracking-widest uppercase font-bold hover:underline"
        style={{ fontFamily: "var(--font-sans)", color: PAPER }}>
        {CONFIG.sosyalMedya.instagramHandle} →
      </a>
    </div>
  );
}

function Mobil() {
  const [idx, setIdx] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const touchStart = useRef(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const armed = useYaklastiMi(rootRef);

  useEffect(() => {
    if (IS_PLACEHOLDER) return;
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === idx) { v.currentTime = 0; v.play().catch(() => {}); }
      else { v.pause(); v.currentTime = PREVIEW_TIME; }
    });
  }, [idx]);

  const go = (dir: number) => setIdx((c) => (c + dir + TOTAL) % TOTAL);

  /* Sürükle-değiştir: hem dokunma hem mouse/pen. 40px'ten fazla yatay hareket
     slaytı değiştirir. */
  const commit = (endX: number) => {
    const diff = touchStart.current - endX;
    if (diff > 40) go(1);
    else if (diff < -40) go(-1);
  };
  const pointerDrag = useRef(false);

  return (
    <div ref={rootRef} style={{ backgroundColor: "transparent" }} className="pt-12 pb-6">
      <Baslik />
      <div className="overflow-hidden w-full cursor-grab active:cursor-grabbing" style={{ touchAction: "pan-y" }}
        onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { commit(e.changedTouches[0].clientX); }}
        onPointerDown={(e) => { if (e.pointerType === "touch") return; pointerDrag.current = true; touchStart.current = e.clientX; }}
        onPointerUp={(e) => { if (!pointerDrag.current) return; pointerDrag.current = false; commit(e.clientX); }}
        onPointerLeave={(e) => { if (!pointerDrag.current) return; pointerDrag.current = false; commit(e.clientX); }}>
        <div style={{ display: "flex", transform: `translateX(calc(${-idx} * 100vw))`, transition: "transform 400ms cubic-bezier(0.4,0,0.2,1)" }}>
          {SLIDES.map((slide, i) => (
            <div key={i} style={{ width: "100vw", flexShrink: 0, display: "flex", justifyContent: "center", padding: "0 40px" }}>
              <div style={{ width: "min(72vw, 300px)" }}>
                <FilmCerceve isCenter={i === idx} caption={YAZLAR[i % YAZLAR.length]}>
                  <VideoYuvasi slide={slide} isActive={i === idx}
                    load={armed && yakinMi(i, idx, TOTAL, 1)}
                    videoRef={IS_PLACEHOLDER ? undefined : (el) => { videoRefs.current[i] = el; }}
                    onEnded={i === idx && !IS_PLACEHOLDER ? () => setIdx((c) => (c + 1) % TOTAL) : undefined} />
                </FilmCerceve>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col items-center gap-3 py-5 px-8">
        <div className="flex gap-2">
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} style={{
              width: i === idx ? "22px" : "7px", height: "7px", borderRadius: "4px",
              backgroundColor: i === idx ? GOLD : "rgba(231,225,207,0.25)",
              transition: "all 280ms ease", border: "none", cursor: "pointer", padding: 0,
            }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Desktop() {
  const [current, setCurrent] = useState(Math.floor(TOTAL / 2));
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const dragStart = useRef(0);
  const dragging = useRef(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const armed = useYaklastiMi(sectionRef);
  const wheelLock = useRef(false);

  useEffect(() => {
    if (IS_PLACEHOLDER) return;
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      const isCenter = virtualRel(i, current, TOTAL) === 0;
      if (isCenter) { v.currentTime = 0; v.play().catch(() => {}); }
      else { v.pause(); v.currentTime = PREVIEW_TIME; }
    });
  }, [current]);

  const go = (dir: number) => setCurrent((c) => c + dir);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (wheelLock.current || Math.abs(e.deltaX) < 12) return;
      wheelLock.current = true;
      setCurrent((c) => c + (e.deltaX > 0 ? 1 : -1));
      setTimeout(() => { wheelLock.current = false; }, 480);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 overflow-hidden" style={{ backgroundColor: "transparent" }}>
      <Baslik />
      <div ref={carouselRef} className="relative w-full select-none"
        style={{ height: `calc(${CENTER_VW * 16 / 9}vw + ${LABEL_H}px + 46px)` }}
        onPointerDown={(e) => { dragging.current = true; dragStart.current = e.clientX; }}
        onPointerUp={(e) => {
          if (!dragging.current) return;
          dragging.current = false;
          const diff = dragStart.current - e.clientX;
          if (Math.abs(diff) > 40) go(diff > 0 ? 1 : -1);
        }}>
        {SLIDES.map((slide, i) => {
          const rel = virtualRel(i, current, TOTAL);
          const isCenter = rel === 0;
          const absRel = Math.abs(rel);
          const isBuffer = absRel === 4;
          const visible = absRel <= 3;
          return (
            <div key={i} className="absolute flex flex-col items-center gap-2"
              style={{
                left: "50%", bottom: 0,
                width: isCenter ? `${CENTER_VW}vw` : `${SIDE_VW}vw`,
                transform: getTransform(i, current, TOTAL),
                transition: isBuffer ? "none" : "transform 500ms cubic-bezier(0.4,0,0.2,1), opacity 400ms ease, width 400ms ease",
                opacity: isBuffer ? 0 : visible ? (isCenter ? 1 : absRel === 1 ? 0.72 : 0.4) : 0,
                pointerEvents: visible ? "auto" : "none",
                cursor: isCenter ? "default" : "pointer",
              }}
              onClick={() => !isCenter && setCurrent(i)}>
              <FilmCerceve isCenter={isCenter} caption={YAZLAR[i % YAZLAR.length]}>
                <VideoYuvasi slide={slide} isActive={isCenter}
                  load={armed && absRel <= 1}
                  videoRef={IS_PLACEHOLDER ? undefined : (el) => { videoRefs.current[i] = el; }}
                  onEnded={isCenter && !IS_PLACEHOLDER ? () => setCurrent((c) => c + 1) : undefined} />
              </FilmCerceve>
            </div>
          );
        })}
      </div>
      <div className="flex justify-center gap-2 mt-6">
        {SLIDES.map((_, i) => {
          const active = ((current % TOTAL) + TOTAL) % TOTAL;
          return (
            <button key={i} onClick={() => setCurrent((c) => c + virtualRel(i, c, TOTAL))}
              style={{
                width: i === active ? "22px" : "7px", height: "7px", borderRadius: "4px",
                backgroundColor: i === active ? GOLD : "rgba(231,225,207,0.22)",
                transition: "all 280ms ease", border: "none", cursor: "pointer", padding: 0,
              }} />
          );
        })}
      </div>
    </section>
  );
}

export default function SosyalMedya() {
  /* Yalnız görünen düzeni MOUNT et. Aksi halde gizli (display:none) diğer
     carousel de <video>'larını yükler → mobilde boşuna mp4 trafiği. Tek
     bileşen render'ı hem trafiği yarıya indirir hem abort churn'ünü keser. */
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  /* İlk kare (JS öncesi/hydration) — düzen kaymasını önleyen yer tutucu. */
  if (isMobile === null) {
    return <div aria-hidden style={{ minHeight: "70vh" }} />;
  }
  return isMobile ? <Mobil /> : <Desktop />;
}
