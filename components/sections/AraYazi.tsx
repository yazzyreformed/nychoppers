"use client";

import Image from "next/image";

/* Ara yazı — arkaplansız PNG (medya/yazılar).
   Boyut: manuel metnin font-size clamp'iyle eşitlendi
   (h = trim_h/cap × fontsize × 0.72 ≈ ×1.17). */
export default function AraYazi() {
  return (
    <section
      style={{
        backgroundColor: "#76120c",
        backgroundImage: "url('/afis-scroll/sahne-2/zemin.png')",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        padding: "clamp(4rem, 8vw, 7rem) clamp(1.5rem, 4vw, 4rem)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Image
        src="/yazilar/arayazi_v2.png"
        alt="Bir teknik değil, onu taşıyanların adı."
        width={2110}
        height={194}
        sizes="(max-width: 768px) 90vw, 760px"
        priority
        style={{ height: "clamp(2.41rem, 5.85vw, 5.21rem)", width: "auto", maxWidth: "100%" }}
      />
    </section>
  );
}
