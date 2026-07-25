"use client";

import type { CSSProperties } from "react";
import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Motion = "left" | "right" | "top" | "bottom" | "scale";
type Anchor = "edge" | "center" | "bottom-center";

type PosterElement = {
  id: string;
  src: string;
  width: number;
  height: number;
  motion: Motion;
  flush?: Exclude<Motion, "scale">;
  anchor?: Anchor;
  left?: string;
  right?: string;
  top?: string;
  bottom?: string;
  size: string;
  mobileSize?: string;
  z?: number;
};

type PosterScene = {
  id: string;
  label: string;
  background: string;
  elements: PosterElement[];
};

const SCENES: PosterScene[] = [
  {
    id: "adam-kadin",
    label: "Good food. Good people. Good times.",
    background: "/afis-scroll/sahne-1/zemin.png",
    elements: [
      {
        id: "baslik",
        src: "/afis-scroll/sahne-1/baslik-v3.png",
        width: 1403,
        height: 439,
        motion: "scale",
        anchor: "center",
        left: "50%",
        top: "24.1%",
        size: "55.7%",
        mobileSize: "55.7%",
        z: 4,
      },
      {
        id: "kadin",
        src: "/afis-scroll/sahne-1/kadin.png",
        width: 975,
        height: 1133,
        motion: "left",
        flush: "left",
        anchor: "center",
        left: "16.7%",
        top: "67.8%",
        size: "25%",
        mobileSize: "25%",
        z: 5,
      },
      {
        id: "adam",
        src: "/afis-scroll/sahne-1/adam.png",
        width: 1008,
        height: 1306,
        motion: "right",
        flush: "right",
        anchor: "center",
        left: "87.3%",
        top: "67.4%",
        size: "25%",
        mobileSize: "25%",
        z: 4,
      },
      {
        id: "metin",
        src: "/afis-scroll/sahne-1/metin-v3.png",
        width: 1353,
        height: 451,
        motion: "scale",
        anchor: "center",
        left: "50%",
        top: "57.8%",
        size: "18.5%",
        mobileSize: "18.5%",
        z: 7,
      },
      {
        id: "rozet",
        src: "/afis-scroll/sahne-1/nyc-rozet-v3.png",
        width: 1126,
        height: 726,
        motion: "scale",
        anchor: "center",
        left: "50%",
        top: "81.6%",
        size: "10%",
        mobileSize: "10%",
        z: 8,
      },
      {
        id: "alt-slogan",
        src: "/afis-scroll/sahne-1/alt-slogan-v3.png",
        width: 2280,
        height: 72,
        motion: "bottom",
        anchor: "center",
        left: "50%",
        top: "96.5%",
        size: "30%",
        mobileSize: "30%",
        z: 9,
      },
    ],
  },
  {
    id: "kirmizi-kalabalik",
    label: "Look at you. You're doing great.",
    background: "/afis-scroll/sahne-2/zemin.png",
    elements: [
      {
        id: "bas-01",
        src: "/afis-scroll/sahne-2/bas-01.png",
        width: 1902,
        height: 1668,
        motion: "top",
        flush: "top",
        anchor: "center",
        left: "29.4%",
        top: "24%",
        size: "22%",
        mobileSize: "22%",
        z: 4,
      },
      {
        id: "bas-02",
        src: "/afis-scroll/sahne-2/bas-02.png",
        width: 1908,
        height: 1527,
        motion: "top",
        flush: "top",
        anchor: "center",
        left: "67.6%",
        top: "22.5%",
        size: "22%",
        mobileSize: "22%",
        z: 4,
      },
      {
        id: "bas-03",
        src: "/afis-scroll/sahne-2/bas-03.png",
        width: 1154,
        height: 1918,
        motion: "left",
        flush: "left",
        anchor: "center",
        left: "7.5%",
        top: "25.4%",
        size: "15%",
        mobileSize: "15%",
        z: 5,
      },
      {
        id: "bas-04",
        src: "/afis-scroll/sahne-2/bas-04.png",
        width: 1538,
        height: 1906,
        motion: "right",
        flush: "right",
        anchor: "center",
        left: "92%",
        top: "24.6%",
        size: "16%",
        mobileSize: "16%",
        z: 5,
      },
      {
        id: "bas-05",
        src: "/afis-scroll/sahne-2/bas-05.png",
        width: 1226,
        height: 1924,
        motion: "left",
        flush: "left",
        anchor: "center",
        left: "6.6%",
        top: "74.1%",
        size: "13%",
        mobileSize: "13%",
        z: 5,
      },
      {
        id: "bas-06",
        src: "/afis-scroll/sahne-2/bas-06.png",
        width: 1374,
        height: 1908,
        motion: "right",
        flush: "right",
        anchor: "center",
        left: "93%",
        top: "73.4%",
        size: "14%",
        mobileSize: "14%",
        z: 5,
      },
      {
        id: "bas-07",
        src: "/afis-scroll/sahne-2/bas-07.png",
        width: 1908,
        height: 1701,
        motion: "bottom",
        flush: "bottom",
        anchor: "center",
        left: "27.9%",
        top: "76.4%",
        size: "21%",
        mobileSize: "21%",
        z: 4,
      },
      {
        id: "bas-08",
        src: "/afis-scroll/sahne-2/bas-08.png",
        width: 1900,
        height: 1727,
        motion: "bottom",
        flush: "bottom",
        anchor: "center",
        left: "71.8%",
        top: "77.2%",
        size: "20%",
        mobileSize: "20%",
        z: 4,
      },
      {
        id: "orta-yazi",
        src: "/afis-scroll/sahne-2/orta-yazi-v3.png",
        width: 809,
        height: 1097,
        motion: "scale",
        anchor: "center",
        left: "50%",
        top: "47.1%",
        size: "12%",
        mobileSize: "12%",
        z: 8,
      },
      {
        id: "alt-logo",
        src: "/afis-scroll/sahne-2/alt-logo-v3.png",
        width: 1350,
        height: 372,
        motion: "scale",
        anchor: "center",
        left: "50%",
        top: "89.7%",
        size: "17.5%",
        mobileSize: "17.5%",
        z: 8,
      },
    ],
  },
  {
    id: "cocuk",
    label: "New York Choppers",
    background: "/afis-scroll/sahne-3/zemin.png",
    elements: [
      {
        id: "nyc",
        src: "/afis-scroll/sahne-3/nyc-v3.png",
        width: 952,
        height: 734,
        motion: "left",
        anchor: "center",
        left: "18.9%",
        top: "50.8%",
        size: "14%",
        mobileSize: "14%",
        z: 7,
      },
      {
        id: "cocuk",
        src: "/afis-scroll/sahne-3/cocuk.png",
        width: 1086,
        height: 1369,
        motion: "bottom",
        flush: "bottom",
        anchor: "center",
        left: "50%",
        top: "57.7%",
        size: "27%",
        mobileSize: "27%",
        z: 5,
      },
      {
        id: "choppers",
        src: "/afis-scroll/sahne-3/choppers-v3.png",
        width: 1221,
        height: 486,
        motion: "right",
        anchor: "center",
        left: "82.1%",
        top: "49.4%",
        size: "23%",
        mobileSize: "23%",
        z: 8,
      },
    ],
  },
];

type ItemStyle = CSSProperties & {
  "--item-size"?: string;
  "--item-size-mobile"?: string;
};

function PosterItem({
  sceneIndex,
  item,
}: {
  sceneIndex: number;
  item: PosterElement;
}) {
  const style: ItemStyle = {
    left: item.left,
    right: item.right,
    top: item.top,
    bottom: item.bottom,
    zIndex: item.z ?? 3,
    "--item-size": item.size,
    "--item-size-mobile": item.mobileSize ?? item.size,
  };

  const isCenter = item.anchor === "center" || item.anchor === "bottom-center";

  return (
    <div
      className="afis-item"
      style={style}
      data-anchor={item.anchor ?? "edge"}
      data-edge={item.flush}
      data-center={isCenter ? "true" : undefined}
      data-item-wrap={item.id}
    >
      <Image
        className="afis-item-visual"
        src={item.src}
        alt=""
        width={item.width}
        height={item.height}
        sizes="(max-width: 768px) 70vw, 40vw"
        draggable={false}
        data-scene-item={sceneIndex}
        data-item={item.id}
        data-motion={item.motion}
      />
    </div>
  );
}

function PosterSceneLayer({
  scene,
  index,
}: {
  scene: PosterScene;
  index: number;
}) {
  return (
    <div className="afis-scene" data-scene={index} aria-label={scene.label}>
      <Image
        className="afis-bg"
        data-scene-bg={index}
        src={scene.background}
        alt=""
        fill
        sizes="100vw"
        priority={index === 0}
      />
      <div className="afis-elements" data-scene-elements={index}>
        {scene.elements.map((item) => (
          <PosterItem key={item.id} sceneIndex={index} item={item} />
        ))}
      </div>
    </div>
  );
}

export default function FlexAnimasyon() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const backgrounds = gsap.utils.toArray<HTMLElement>("[data-scene-bg]", root);
        const sceneItems = SCENES.map((_, index) =>
          gsap.utils.toArray<HTMLElement>(`[data-scene-item="${index}"]`, root),
        );
        const stage = root.querySelector<HTMLElement>(".afis-stage");

        const hiddenTransform = (element: HTMLElement) => {
          const motion = (element.dataset.motion ?? "scale") as Motion;
          const stageRect = stage?.getBoundingClientRect();
          const itemRect = element.getBoundingClientRect();
          if (!stageRect) return { x: 0, y: 0, scale: motion === "scale" ? 0 : 1 };

          const gap = 8;
          return {
            x:
              motion === "left"
                ? stageRect.left - itemRect.right - gap
                : motion === "right"
                  ? stageRect.right - itemRect.left + gap
                  : 0,
            y:
              motion === "top"
                ? stageRect.top - itemRect.bottom - gap
                : motion === "bottom"
                  ? stageRect.bottom - itemRect.top + gap
                  : 0,
            scale: motion === "scale" ? 0 : 1,
          };
        };

        gsap.set(backgrounds, { opacity: 0 });
        gsap.set(backgrounds[0], { opacity: 1 });

        sceneItems.flat().forEach((element) => {
          const hidden = hiddenTransform(element);
          gsap.set(element, {
            opacity: 0,
            x: hidden.x,
            y: hidden.y,
            scale: hidden.scale,
            transformOrigin: "50% 50%",
            force3D: true,
          });
        });

        const enter = (timeline: gsap.core.Timeline, index: number) => {
          timeline.to(sceneItems[index], {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: 1,
            stagger: { amount: 0.24, from: "edges" },
            ease: "none",
          });
        };

        const exitAndSwap = (
          timeline: gsap.core.Timeline,
          current: number,
          next: number,
          label: string,
        ) => {
          timeline.addLabel(label);
          timeline.to(
            sceneItems[current],
            {
              opacity: 0,
              x: (_index, element: HTMLElement) => hiddenTransform(element).x,
              y: (_index, element: HTMLElement) => hiddenTransform(element).y,
              scale: (_index, element: HTMLElement) => hiddenTransform(element).scale,
              duration: 1,
              stagger: { amount: 0.18, from: "edges" },
              ease: "none",
            },
            label,
          );
          timeline.to(backgrounds[current], { opacity: 0, duration: 1, ease: "none" }, label);
          timeline.to(backgrounds[next], { opacity: 1, duration: 1, ease: "none" }, label);
        };

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });

        timeline.to({}, { duration: 1 });
        enter(timeline, 0);
        timeline.to({}, { duration: 1.4 });
        exitAndSwap(timeline, 0, 1, "swap-0-1");
        timeline.to({}, { duration: 0.9 });
        enter(timeline, 1);
        timeline.to({}, { duration: 1.4 });
        exitAndSwap(timeline, 1, 2, "swap-1-2");
        timeline.to({}, { duration: 0.9 });
        enter(timeline, 2);
        timeline.to({}, { duration: 1.6 });

        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh, { once: true });

        return () => {
          window.removeEventListener("load", refresh);
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      });

      return () => media.revert();
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      className="afis-scroll-root"
      style={{ height: "var(--afis-scroll-height, 1060svh)" }}
      data-calibration-role="afis-scroll-root"
      aria-labelledby="afis-scroll-title"
    >
      <h2 id="afis-scroll-title" className="sr-only">
        New York Choppers afiş hikâyeleri
      </h2>

      <div
        className="afis-scroll-sticky"
        style={{
          top: "var(--afis-sticky-top, 85px)",
          height: "calc(100svh - var(--afis-sticky-top, 85px))",
        }}
      >
        <div className="afis-stage" data-calibration-role="afis-scroll-stage">
          {SCENES.map((scene, index) => (
            <PosterSceneLayer key={scene.id} scene={scene} index={index} />
          ))}
        </div>
      </div>

      <style jsx global>{`
        .afis-scroll-root {
          --afis-scroll-height: 1060svh;
          --afis-sticky-top: 85px;
          position: relative;
          height: var(--afis-scroll-height);
          overflow: clip;
          background: #1d3f57;
        }

        .afis-scroll-sticky {
          position: sticky;
          top: var(--afis-sticky-top);
          width: 100%;
          height: calc(100svh - var(--afis-sticky-top));
          overflow: clip;
        }

        .afis-stage,
        .afis-scene,
        .afis-elements {
          position: absolute;
          inset: 0;
        }

        .afis-stage {
          overflow: clip;
          isolation: isolate;
          background: #1d3f57;
        }

        .afis-scene {
          pointer-events: none;
        }

        .afis-bg {
          object-fit: cover;
          object-position: center;
          z-index: 0;
          will-change: opacity;
        }

        .afis-elements {
          z-index: 2;
        }

        .afis-item {
          position: absolute;
          width: var(--item-size);
          line-height: 0;
        }

        .afis-item[data-anchor="center"] {
          transform: translate(-50%, -50%);
        }

        .afis-item[data-anchor="bottom-center"] {
          transform: translateX(-50%);
        }

        .afis-item-visual {
          display: block;
          width: 100%;
          height: auto;
          user-select: none;
          will-change: transform, opacity;
        }

        @media (max-width: 767px) {
          .afis-scroll-root {
            --afis-scroll-height: 950svh;
            --afis-sticky-top: 65px;
          }

          /* Kompozisyon 16:9 için kurgulandı; portre telefonda öğeler kadrajın
             ortasında küçük kalıyordu. Hepsi center-anchored olduğundan
             genişliği ~1.85× büyütmek merkezleri sabit tutarak sahneyi
             masaüstündeki gibi doldurur (kenar öğeleri taşar → clip, istenen). */
          .afis-item {
            width: calc(var(--item-size-mobile) * 1.5);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .afis-scroll-root {
            height: auto !important;
            overflow: visible;
          }

          .afis-scroll-sticky,
          .afis-stage {
            position: relative;
            inset: auto;
            top: auto !important;
            width: 100%;
            height: auto !important;
            overflow: visible;
          }

          .afis-stage {
            display: grid;
          }

          .afis-scene {
            position: relative;
            inset: auto;
            width: 100%;
            aspect-ratio: 16 / 9;
            overflow: clip;
          }

          .afis-bg,
          .afis-item-visual {
            opacity: 1 !important;
            transform: none !important;
          }

          .afis-item[data-anchor="center"] {
            transform: translate(-50%, -50%) !important;
          }

          .afis-item[data-anchor="bottom-center"] {
            transform: translateX(-50%) !important;
          }

        }
      `}</style>
    </section>
  );
}
