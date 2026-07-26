"use client";

import Image from "next/image";
import { Fragment } from "react";

const LOGOLAR = [
  { src: "/choppers-seridi/logo-krem.png", width: 1415, height: 451, alt: "Choppers — Good food. Good people. Good times." },
  { src: "/choppers-seridi/logo-kirmizi.png", width: 1023, height: 285, alt: "Choppers — American Style Chopped Sandwich" },
  { src: "/choppers-seridi/tabela-altin.png", width: 2109, height: 542, alt: "Choppers tabela logosu" },
  { src: "/choppers-seridi/logo-isik.png", width: 956, height: 253, alt: "Choppers ışıklı logo" },
  { src: "/choppers-seridi/logo-klasik.png", width: 1362, height: 384, alt: "Choppers klasik logo" },
];

const STICKER = {
  src: "/choppers-seridi/daire-sticker.png",
  width: 1119,
  height: 1119,
};

function SeritGrubu({ dekoratif = false }: { dekoratif?: boolean }) {
  return (
    <div className="choppers-seridi-grup" aria-hidden={dekoratif || undefined}>
      {LOGOLAR.map((logo) => (
        <Fragment key={logo.src}>
          <Image
            className="choppers-seridi-logo"
            src={logo.src}
            width={logo.width}
            height={logo.height}
            alt={dekoratif ? "" : logo.alt}
            sizes="(max-width: 768px) 65vw, 34vw"
          />
          <Image
            className="choppers-seridi-sticker"
            src={STICKER.src}
            width={STICKER.width}
            height={STICKER.height}
            alt=""
            aria-hidden="true"
            sizes="(max-width: 768px) 28vw, 10vw"
          />
        </Fragment>
      ))}
    </div>
  );
}

export default function ChoppersSeridi() {
  return (
    <section className="choppers-seridi" aria-label="Choppers logo şeridi">
      <div className="choppers-seridi-iz">
        <SeritGrubu />
        <SeritGrubu dekoratif />
      </div>

      <style jsx>{`
        .choppers-seridi {
          --logo-yuksekligi: clamp(7.5rem, 12.5vw, 11.75rem);
          --eleman-araligi: clamp(1.35rem, 2.4vw, 2.9rem);
          position: relative;
          overflow: hidden; /* iOS Safari <16 'clip'i geçersiz sayıp atıyordu */
          width: 100%;
          padding-block: clamp(2rem, 3.4vw, 3.75rem);
          background: var(--navy);
        }

        .choppers-seridi-iz {
          display: flex;
          flex-flow: row nowrap; /* iOS'ta satırın dikeye düşmesini engelle */
          width: max-content;
          will-change: transform;
          animation: choppers-saga-akis 42s linear infinite;
        }

        :global(.choppers-seridi-grup) {
          display: flex;
          flex-flow: row nowrap;
          flex: none;
          align-items: center;
          gap: var(--eleman-araligi);
          padding-right: var(--eleman-araligi);
        }

        :global(.choppers-seridi-logo) {
          display: block;
          flex: none;
          width: auto;
          max-width: none;
          height: var(--logo-yuksekligi);
          object-fit: contain;
        }

        :global(.choppers-seridi-sticker) {
          display: block;
          flex: none;
          width: auto;
          max-width: none;
          height: calc(var(--logo-yuksekligi) * 0.92);
          object-fit: contain;
          will-change: transform;
          animation: choppers-ters-donus 6.8s linear infinite;
        }

        @keyframes choppers-saga-akis {
          from {
            transform: translate3d(-50%, 0, 0);
          }
          to {
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes choppers-ters-donus {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(-360deg);
          }
        }

        @media (max-width: 640px) {
          .choppers-seridi {
            --logo-yuksekligi: clamp(6.25rem, 30vw, 8rem);
            --eleman-araligi: clamp(1rem, 4vw, 1.5rem);
            padding-block: clamp(1.5rem, 7vw, 2.25rem);
          }

          .choppers-seridi-iz {
            animation-duration: 32s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .choppers-seridi-iz,
          :global(.choppers-seridi-sticker) {
            animation-play-state: paused;
          }
        }
      `}</style>
    </section>
  );
}
