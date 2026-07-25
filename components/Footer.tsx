import Link from "next/link";
import CONFIG from "@/lib/config";

export default function Footer({ variant = "default" }: { variant?: "default" | "menu" }) {
  const strong = "var(--navy)";
  const body = "rgba(43,35,32,0.76)";
  const muted = "rgba(5,68,103,0.68)";
  const faint = "rgba(43,35,32,0.54)";

  return (
    <footer
      className="py-16 relative z-10"
      data-variant={variant}
      style={{ backgroundColor: "#efe4ce" }}
    >
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">

        {/* Marka */}
        <div className="flex flex-col items-center md:items-start gap-4">
          {/* Logo varsa: <Image src="/logo.svg" ... /> */}
          <span
            className="text-2xl md:text-3xl tracking-wide uppercase leading-none"
            style={{ fontFamily: "var(--font-display)", color: strong }}
          >
            {CONFIG.marka}
          </span>
          <p
            className="text-sm leading-relaxed max-w-xs"
            style={{ fontFamily: "var(--font-sans)", color: "rgba(43,35,32,0.68)" }}
          >
            {CONFIG.slogan}
          </p>
          <p
            className="text-xs"
            style={{ fontFamily: "var(--font-sans)", color: faint }}
          >
            {CONFIG.sehir}
          </p>
        </div>

        {/* Sayfalar */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <h4
            className="text-[10px] tracking-[0.4em] uppercase mb-2"
            style={{ fontFamily: "var(--font-sans)", color: muted, fontWeight: 700 }}
          >
            Sayfalar
          </h4>
          {CONFIG.navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm transition-opacity duration-300 hover:opacity-100"
              style={{ fontFamily: "var(--font-sans)", color: body }}
            >
              {l.label} →
            </Link>
          ))}
          <a
            href={CONFIG.ctaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm transition-opacity duration-300 hover:opacity-100"
            style={{ fontFamily: "var(--font-sans)", color: body }}
          >
            {CONFIG.ctaMetin} →
          </a>
        </div>

        {/* İletişim */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <h4
            className="text-[10px] tracking-[0.4em] uppercase mb-2"
            style={{ fontFamily: "var(--font-sans)", color: muted, fontWeight: 700 }}
          >
            Bize Ulaşın
          </h4>
          <a
            href={`tel:${CONFIG.telefon}`}
            className="text-sm transition-opacity duration-300 hover:opacity-100"
            style={{ fontFamily: "var(--font-sans)", color: body }}
          >
            {CONFIG.telefon}
          </a>
          <a
            href={`https://wa.me/${CONFIG.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm transition-opacity duration-300 hover:opacity-100"
            style={{ fontFamily: "var(--font-sans)", color: body }}
          >
            WhatsApp →
          </a>
          <a
            href={CONFIG.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm transition-opacity duration-300 hover:opacity-100"
            style={{ fontFamily: "var(--font-sans)", color: body }}
          >
            Instagram →
          </a>
          <p
            className="text-[13px] leading-relaxed max-w-[260px] mt-1"
            style={{ fontFamily: "var(--font-sans)", color: "rgba(43,35,32,0.66)" }}
          >
            {CONFIG.adres}
          </p>
          <p
            className="text-xs"
            style={{ fontFamily: "var(--font-sans)", color: faint }}
          >
            {CONFIG.saat}
          </p>
        </div>
      </div>

      {/* Alt şerit */}
      <div
        className="mt-14 pt-7 text-center text-xs"
        style={{
          borderTop: "1px solid rgba(5,68,103,0.22)",
          fontFamily: "var(--font-sans)",
          color: "rgba(43,35,32,0.52)",
        }}
      >
        © {new Date().getFullYear()} {CONFIG.marka}. Tüm hakları saklıdır.
      </div>
    </footer>
  );
}
