"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HANDS = [
  {
    id: "top-left",
    src: "/karsilama/hand-top-left.png",
    width: 1096,
    height: 965,
    fromX: "-55vw",
    fromY: "-45vh",
  },
  {
    id: "top-right",
    src: "/karsilama/hand-top-right-flip-v2.png",
    width: 1254,
    height: 919,
    fromX: "55vw",
    fromY: "-45vh",
  },
  {
    id: "bottom-left",
    src: "/karsilama/hand-bottom-left-flip-v2.png",
    width: 1240,
    height: 953,
    fromX: "-55vw",
    fromY: "45vh",
  },
  {
    id: "bottom-right",
    src: "/karsilama/hand-bottom-right.png",
    width: 924,
    height: 1034,
    fromX: "55vw",
    fromY: "45vh",
  },
] as const;

export default function Karsilama() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const hands = gsap.utils.toArray<HTMLElement>("[data-welcome-hand]", section);
      const centers = gsap.utils.toArray<HTMLElement>("[data-welcome-center]", section);

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduceMotion) {
        gsap.set([...hands, ...centers], {
          clearProps: "transform,opacity",
          opacity: 1,
        });
        return;
      }

      /* Sağlamlık: içerik CSS'te varsayılan GÖRÜNÜR. Animasyon tek seferlik bir
         "giriş" olarak çalışır; immediateRender:false → tween oynayana kadar
         içeriği gizlemez, yani ScrollTrigger hiç ateşlemezse bile ekranda
         hiçbir şey kaybolmaz (mobilde en sık görülen "boş bölüm" kusurunu
         kökten kapatır). once:true → geçince tekrar gizlenmez. */
      const timeline = gsap.timeline({ paused: true });

      timeline.fromTo(
        hands,
        {
          x: (_index, element: HTMLElement) => element.dataset.fromX ?? "0",
          y: (_index, element: HTMLElement) => element.dataset.fromY ?? "0",
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.07,
          ease: "power3.out",
          immediateRender: false,
        },
        0,
      );

      timeline.fromTo(
        centers,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.82,
          stagger: 0.13,
          ease: "back.out(1.55)",
          immediateRender: false,
        },
        0.24,
      );

      const play = () => timeline.play();

      const visibilityTrigger = ScrollTrigger.create({
        trigger: section,
        start: "top 82%",
        once: true,
        invalidateOnRefresh: true,
        onEnter: play,
      });

      /* Sayfa bölüm görünürken açılırsa (reload/derin link) onEnter gecikebilir;
         ilk karede zaten görünürse hemen oynat. */
      if (section.getBoundingClientRect().top < window.innerHeight * 0.82) play();

      return () => {
        visibilityTrigger.kill();
        timeline.kill();
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="welcome-stage"
      aria-labelledby="welcome-title"
    >
      {HANDS.map((hand) => (
        <div
          key={hand.id}
          className={`welcome-hand welcome-hand-${hand.id}`}
          data-welcome-hand
          data-from-x={hand.fromX}
          data-from-y={hand.fromY}
          aria-hidden="true"
        >
          <Image
            src={hand.src}
            alt=""
            width={hand.width}
            height={hand.height}
            sizes="(max-width: 767px) 55vw, 31vw"
            draggable={false}
          />
        </div>
      ))}

      <div className="welcome-center">
        <div className="welcome-title">
          <div className="welcome-reveal" data-welcome-center>
            <Image
              src="/karsilama/welcome-title.png"
              alt="Real New Yorkers Habit"
              width={1198}
              height={282}
              sizes="(max-width: 767px) 76vw, 58vw"
              priority
            />
          </div>
        </div>

        <div className="welcome-sticker">
          <div className="welcome-reveal" data-welcome-center>
            <div className="welcome-sticker-spin">
              <Image
                src="/karsilama/welcome-sticker.png"
                alt="Choppers — American Style Chopped Sandwich"
                width={1104}
                height={1108}
                sizes="(max-width: 767px) 45vw, 22vw"
                priority
              />
            </div>
          </div>
        </div>

        <div className="welcome-tagline">
          <div className="welcome-reveal" data-welcome-center>
            <Image
              src="/karsilama/welcome-tagline.png"
              alt="American Style Chopped Sandwich"
              width={2280}
              height={72}
              sizes="(max-width: 767px) 86vw, 64vw"
            />
          </div>
        </div>
      </div>

      <h2 id="welcome-title" className="sr-only">
        Real New Yorkers Habit
      </h2>

      <style jsx>{`
        .welcome-stage {
          --nav-height: 85px;
          position: relative;
          height: max(620px, calc(100svh - var(--nav-height)));
          overflow: clip;
          background: #efe4ce;
          isolation: isolate;
        }

        .welcome-hand {
          position: absolute;
          z-index: 1;
          line-height: 0;
          will-change: transform, opacity;
          pointer-events: none;
        }

        .welcome-hand img {
          display: block;
          width: 100%;
          height: auto;
          user-select: none;
        }

        .welcome-hand-top-left {
          top: 0;
          left: 0;
          width: clamp(245px, min(27vw, 46svh), 400px);
        }

        .welcome-hand-top-right {
          top: 0;
          right: 0;
          width: clamp(250px, min(28vw, 50svh), 410px);
        }

        .welcome-hand-bottom-left {
          bottom: 0;
          left: 0;
          width: clamp(245px, min(27vw, 48svh), 390px);
        }

        .welcome-hand-bottom-right {
          right: 0.5vw;
          bottom: 0;
          width: clamp(230px, min(23vw, 41svh), 340px);
        }

        .welcome-center {
          position: absolute;
          z-index: 3;
          top: 0;
          right: 0;
          bottom: 0;
          left: 0;
          pointer-events: none;
        }

        .welcome-title,
        .welcome-sticker,
        .welcome-tagline {
          position: absolute;
          left: 50%;
          line-height: 0;
          transform: translate(-50%, -50%);
        }

        .welcome-reveal {
          transform-origin: 50% 50%;
          will-change: transform, opacity;
        }

        .welcome-title {
          top: 21%;
          width: min(58vw, 700px);
        }

        .welcome-sticker {
          top: 52%;
          width: clamp(190px, 21vw, 295px);
        }

        .welcome-tagline {
          top: 82%;
          width: min(64vw, 780px);
        }

        .welcome-center img {
          display: block;
          width: 100%;
          height: auto;
        }

        .welcome-sticker-spin {
          animation: welcomeStickerSpin 24s linear infinite;
          transform-origin: center;
        }

        @keyframes welcomeStickerSpin {
          to {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 767px) {
          .welcome-stage {
            --nav-height: 65px;
          }

          .welcome-hand-top-left {
            width: min(48vw, 190px);
          }

          .welcome-hand-top-right {
            width: min(48vw, 190px);
          }

          .welcome-hand-bottom-left {
            width: min(49vw, 195px);
          }

          .welcome-hand-bottom-right {
            right: -1vw;
            width: min(45vw, 180px);
          }

          .welcome-title {
            top: 24%;
            width: min(76vw, 410px);
          }

          .welcome-sticker {
            top: 53%;
            width: min(43vw, 190px);
          }

          .welcome-tagline {
            top: 78%;
            width: min(86vw, 420px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .welcome-sticker-spin {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
