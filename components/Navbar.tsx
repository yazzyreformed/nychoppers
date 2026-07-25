"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import CONFIG from "@/lib/config";

/* PNG tuvalleri aksan/çengellere göre farklı yükseklikte. renderH gerçek kırmızı
   ana harf gövdesini 14px'e eşitler; shiftY ise gövde merkezlerini aynı optik
   çizgiye getirir. Böylece flex'in tuval-merkezli hizası milimetrik sapmaz. */
const NAV = [
  { href: "/",           label: "Anasayfa",   src: "/navbar/anasayfa.png",   w: 1335, h: 235, renderH: 16.62, shiftY: 0 },
  { href: "/menu",       label: "Menümüz",    src: "/navbar/menu.png",       w: 807,  h: 277, renderH: 19.79, shiftY: -1.6 },
  { href: "/hakkimizda", label: "Hakkımızda", src: "/navbar/hakkimizda.png", w: 1669, h: 229, renderH: 16.61, shiftY: 0 },
  { href: "/iletisim",   label: "İletişim",   src: "/navbar/iletisim.png",   w: 1139, h: 337, renderH: 24.20, shiftY: 0.4 },
];

export default function Navbar({ surface = "default" }: { surface?: "default" | "menu" }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  /* Üstte + anasayfa → şeffaf zemin; scroll veya iç sayfa → krem zemin. */
  const solid = scrolled || !isHome;
  const logoSrc  = solid ? "/logo/logo_blue.png" : "/logo/logo_red.png";
  const navBg = surface === "menu"
    ? "#efe4ce"
    : solid
      ? "var(--light)"
      : "transparent";

  const NavImg = ({ item }: { item: (typeof NAV)[number] }) => (
    <Link
      href={item.href}
      className="block transition-opacity duration-300 hover:opacity-60"
      style={{ opacity: pathname === item.href ? 1 : 0.82 }}
      aria-label={item.label}
    >
      <Image
        src={item.src}
        alt={item.label}
        width={item.w}
        height={item.h}
        sizes="180px"
        style={{
          display: "block",
          height: item.renderH,
          width: "auto",
          transform: `translateY(${item.shiftY}px)`,
        }}
        priority
      />
    </Link>
  );

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          backgroundColor: navBg,
          backdropFilter: solid && surface !== "menu" ? "blur(8px)" : "none",
          borderBottom: solid ? "1px solid rgba(43,35,32,0.08)" : "1px solid transparent",
        }}
      >
        <div className="container mx-auto px-6 h-16 md:h-[84px] flex items-center justify-between">

          {/* Sol menü png */}
          <div className="hidden md:flex items-center gap-9">
            <NavImg item={NAV[0]} />
            <NavImg item={NAV[1]} />
          </div>

          {/* Orta — logo (2 versiyon, renk-değişim). Her durumda görünür. */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <Link href="/" className="block" aria-label={CONFIG.marka}>
              <Image
                src={logoSrc}
                alt={CONFIG.marka}
                width={1254}
                height={1254}
                sizes="72px"
                className="h-[46px] md:h-[62px] w-auto transition-all duration-500"
                priority
              />
            </Link>
          </div>

          {/* Sağ menü png + yol tarifi (hover'da mavi sürüm) */}
          <div className="hidden md:flex items-center gap-9">
            <NavImg item={NAV[2]} />
            <NavImg item={NAV[3]} />
            <a href={CONFIG.googleMapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Yol tarifi al"
               className="group relative block h-[27px] w-[145px] transition-transform duration-300 hover:-translate-y-[1px]">
              <Image
                src="/navbar/yol_tarifi_kirmizi.png"
                alt="Yol Tarifi"
                width={2528}
                height={473}
                sizes="150px"
                className="absolute inset-0 h-full w-full object-contain transition-opacity duration-300 group-hover:opacity-0"
                priority
              />
              <Image
                src="/navbar/yol_tarifi_mavi.png"
                alt=""
                width={2549}
                height={462}
                sizes="150px"
                className="absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                priority
              />
            </a>
          </div>

          {/* Mobil hamburger */}
          <button
            className="md:hidden ml-auto flex flex-col gap-[5px] p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menüyü Aç"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block w-6 h-[2px] rounded-full transition-all duration-300 origin-center"
                style={{
                  backgroundColor: "var(--primary)",
                  transform: i === 0 && menuOpen ? "rotate(45deg) translateY(6.5px)"
                    : i === 2 && menuOpen ? "rotate(-45deg) translateY(-6.5px)" : "none",
                  opacity: i === 1 && menuOpen ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobil overlay */}
      <div
        className="fixed inset-0 z-40 flex flex-col items-center justify-center transition-all duration-500"
        style={{
          backgroundColor: "var(--primary)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
        }}
      >
        <nav className="flex flex-col items-center gap-7">
          {CONFIG.navLinks.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="uppercase transition-all duration-300"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--light)",
                fontSize: "clamp(2rem, 9vw, 3.5rem)",
                letterSpacing: "0.02em",
                transitionDelay: `${i * 55}ms`,
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateY(0)" : "translateY(16px)",
              }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="relative mt-3 block h-10 w-52"
            aria-label="Yol tarifi al"
          >
            <Image
              src="/navbar/yol_tarifi_kirmizi.png"
              alt="Yol Tarifi"
              width={2528}
              height={473}
              sizes="220px"
              className="h-full w-full object-contain"
            />
          </a>
        </nav>
      </div>
    </>
  );
}
