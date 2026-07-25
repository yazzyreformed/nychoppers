import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CONFIG from "@/lib/config";
import kabuk from "../sayfa-kabuk.module.css";

/* ─── Bilgi satırı ─── */
function Satir({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <p style={{
        fontFamily: "var(--font-sans)",
        fontSize: "0.6rem",
        fontWeight: 700,
        letterSpacing: "0.45em",
        textTransform: "uppercase",
        color: "rgba(244,240,232,0.4)",
        margin: 0,
      }}>
        {label}
      </p>
      <div style={{
        fontFamily: "var(--font-sans)",
        fontSize: "0.95rem",
        color: "rgba(244,240,232,0.85)",
        lineHeight: 1.6,
      }}>
        {children}
      </div>
    </div>
  );
}

/* ─── Harita ─── */
function Harita() {
  const hasSrc = Boolean(CONFIG.googleMapsEmbed);

  return (
    <div style={{
      position: "relative",
      borderRadius: "1.5rem",
      overflow: "hidden",
      minHeight: "clamp(320px, 45vw, 560px)",
      height: "100%",
      backgroundColor: "#C8C0B4",
      boxShadow: "0 22px 55px -30px rgba(5,68,103,0.55)",
    }}>
      {hasSrc ? (
        <iframe
          src={CONFIG.googleMapsEmbed}
          title="Konum"
          width="100%"
          height="100%"
          style={{
            border: 0,
            display: "block",
            minHeight: "clamp(320px, 45vw, 560px)",
            filter: "saturate(0.8) contrast(0.95)",
          }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        /* Placeholder — googleMapsEmbed doldurunca iframe görünür */
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(145deg, #C8C0B4 0%, #B8AFA4 100%)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <span style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.6rem",
            fontWeight: 600,
            letterSpacing: "0.45em",
            textTransform: "uppercase",
            color: "rgba(26,25,23,0.3)",
            border: "1px solid rgba(26,25,23,0.12)",
            padding: "8px 18px",
            borderRadius: 999,
          }}>
            Google Maps Embed
          </span>
        </div>
      )}

      {/* Yol tarifi al — overlay pill */}
      <a
        href={CONFIG.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: "absolute",
          top: 14, right: 14,
          fontFamily: "var(--font-sans)",
          fontSize: "0.6rem",
          fontWeight: 600,
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: "var(--navy)",
          textDecoration: "none",
          backgroundColor: "rgba(244,240,232,0.94)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          padding: "9px 16px",
          borderRadius: 999,
          boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
          transition: "opacity 0.2s",
        }}
      >
        Yol Tarifi Al →
      </a>
    </div>
  );
}

/* ─── Sayfa ─── */
export default function IletisimPage() {
  return (
    <div className={kabuk.shell}>
      <Navbar surface="menu" />
      <div className={`${kabuk.checker} ${kabuk.checkerLeft}`} aria-hidden="true" />
      <div className={`${kabuk.checker} ${kabuk.checkerRight}`} aria-hidden="true" />

      <main className={kabuk.page}>
        <div className={kabuk.content}>

          {/* Üst başlık — navbar İletişim png + tek satır alt yazı */}
          <header className={kabuk.header}>
            <Image
              className={kabuk.titlePng}
              src="/navbar/iletisim.png"
              width={1139}
              height={337}
              alt="İletişim"
              priority
              sizes="(max-width: 760px) 55vw, 340px"
            />
            <p className={kabuk.subtitle} style={{ color: "var(--navy)" }}>
              Adres · Saat · Telefon · Harita
            </p>
          </header>

          {/* Ana grid: bilgi kartı + harita */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "clamp(12px, 2vw, 20px)",
            alignItems: "stretch",
          }}>

            {/* Sol: iletişim bilgi kartı — MAVİ (navy) */}
            <div style={{
              backgroundColor: "var(--navy)",
              borderRadius: "1.5rem",
              padding: "clamp(2rem,4vw,3rem)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "2rem",
              boxShadow: "0 22px 55px -30px rgba(5,68,103,0.6)",
            }}>

              {/* Bilgiler */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>

                {/* Marka başlığı */}
                <div>
                  <p style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 400,
                    fontSize: "clamp(1.7rem, 3vw, 2.3rem)",
                    color: "rgba(244,240,232,0.92)",
                    lineHeight: 1.05,
                    letterSpacing: "0.01em",
                    margin: 0,
                  }}>
                    {CONFIG.marka}
                  </p>
                  <p style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.8rem",
                    color: "var(--accent)",
                    marginTop: "0.4rem",
                    letterSpacing: "0.02em",
                  }}>
                    {CONFIG.slogan}
                  </p>
                </div>

                <Satir label="Adres">
                  {CONFIG.adres}
                </Satir>

                <Satir label="Çalışma Saatleri">
                  {CONFIG.saat}
                </Satir>

                <Satir label="Telefon">
                  <a
                    href={`tel:${CONFIG.telefon}`}
                    style={{ color: "rgba(244,240,232,0.85)", textDecoration: "none" }}
                  >
                    {CONFIG.telefon}
                  </a>
                </Satir>

                {CONFIG.email ? (
                  <Satir label="E-posta">
                    <a
                      href={`mailto:${CONFIG.email}`}
                      style={{ color: "rgba(244,240,232,0.85)", textDecoration: "none" }}
                    >
                      {CONFIG.email}
                    </a>
                  </Satir>
                ) : null}

                <Satir label="Instagram">
                  <a
                    href={CONFIG.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "rgba(244,240,232,0.85)", textDecoration: "none" }}
                  >
                    {CONFIG.sosyalMedya.instagramHandle} →
                  </a>
                </Satir>
              </div>

              {/* CTA butonları */}
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <a
                  href={`https://wa.me/${CONFIG.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    color: "var(--navy)",
                    backgroundColor: "var(--accent)",
                    padding: "12px 22px",
                    borderRadius: 999,
                  }}
                >
                  WhatsApp
                </a>
                <a
                  href={CONFIG.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    color: "rgba(244,240,232,0.85)",
                    border: "1.5px solid rgba(244,240,232,0.25)",
                    padding: "12px 22px",
                    borderRadius: 999,
                  }}
                >
                  Instagram
                </a>
              </div>

            </div>

            {/* Sağ: harita */}
            <Harita />

          </div>
        </div>
      </main>
      <Footer variant="menu" />
    </div>
  );
}
