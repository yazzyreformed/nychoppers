"use client";

/* ═══════════════════════════════════════════════════════════════
   ScrollAyar — mobil scroll sağlamlığı (global, tek sefer)
   · ignoreMobileResize: adres çubuğu göster/gizle → viewport yüksekliği
     değişir; scrub'lı ScrollTrigger'lar bunda sıçramasın diye yenilenmez.
   · orientationchange + font yüklenmesi + tam yük → ScrollTrigger.refresh()
     (yükseklikler kesinleşince tetik konumları doğru hesaplanır).
═══════════════════════════════════════════════════════════════ */

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollAyar() {
  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });

    const refresh = () => ScrollTrigger.refresh();

    // Görseller/fontlar yüklenince yükseklikler değişir → tetikleri yenile.
    window.addEventListener("load", refresh);
    window.addEventListener("orientationchange", refresh);
    if (document.fonts?.ready) document.fonts.ready.then(refresh);

    // İlk boyamadan sonra bir kez daha (lazy görseller yerleşince).
    const t = window.setTimeout(refresh, 600);

    return () => {
      window.removeEventListener("load", refresh);
      window.removeEventListener("orientationchange", refresh);
      window.clearTimeout(t);
    };
  }, []);

  return null;
}
