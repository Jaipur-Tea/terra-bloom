"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { gsap, ScrollTrigger } from "@/components/motion/gsap";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { LIQUID_BOTTOM, LIQUID_CLIP_PATH, LIQUID_TOP } from "./glassGeometry";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* -------------------------------------------------------------------------
   Colour
   ------------------------------------------------------------------------- */

type Rgb = [number, number, number];

const LIQUID_STOPS: { at: number; rgb: Rgb }[] = [
  { at: 0, rgb: [46, 42, 107] }, //   #2E2A6B deep indigo
  { at: 0.45, rgb: [91, 58, 158] }, // #5B3A9E violet
  { at: 0.7, rgb: [156, 63, 134] }, // #9C3F86 magenta
  { at: 1, rgb: [194, 65, 123] }, //   #C2417B rose-pink
];

/** Lavender and rose, each already mixed 40% over paper, so the section
 *  background can be interpolated as a plain colour rather than a stack of
 *  translucent layers. */
const BG_FROM: Rgb = [230, 225, 240];
const BG_TO: Rgb = [243, 227, 224];

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

/** 0 below `from`, 1 above `to`, linear between. */
const ramp = (p: number, from: number, to: number) =>
  clamp01((p - from) / (to - from));

const mix = (a: Rgb, b: Rgb, t: number): Rgb => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
];

const css = (c: Rgb) => `rgb(${c[0]}, ${c[1]}, ${c[2]})`;

const lighten = (c: Rgb, amount: number): Rgb =>
  mix(c, [255, 255, 255], amount);

/** Continuous interpolation across the four stops — never stepped. */
function liquidAt(progress: number): Rgb {
  const p = clamp01(progress);
  for (let i = 0; i < LIQUID_STOPS.length - 1; i += 1) {
    const a = LIQUID_STOPS[i];
    const b = LIQUID_STOPS[i + 1];
    if (p <= b.at) {
      return mix(a.rgb, b.rgb, (p - a.at) / (b.at - a.at));
    }
  }
  return LIQUID_STOPS[LIQUID_STOPS.length - 1].rgb;
}

/** Every scroll-linked value, written straight to custom properties. No React
 *  state is involved, so scrolling never triggers a render. */
function applyProgress(element: HTMLElement, p: number) {
  const base = liquidAt(p);
  element.style.setProperty("--tb-liquid-deep", css(base));
  element.style.setProperty("--tb-liquid-light", css(lighten(base, 0.22)));
  element.style.setProperty("--tb-shift-bg", css(mix(BG_FROM, BG_TO, p)));

  const lemon = ramp(p, 0.3, 0.42);
  element.style.setProperty("--tb-lemon-opacity", `${lemon}`);
  element.style.setProperty("--tb-lemon-shift", `${-24 * lemon}px`);

  element.style.setProperty("--tb-cap-1", `${1 - ramp(p, 0.24, 0.3)}`);
  element.style.setProperty(
    "--tb-cap-2",
    `${ramp(p, 0.38, 0.44) * (1 - ramp(p, 0.56, 0.62))}`,
  );
  element.style.setProperty("--tb-cap-3", `${ramp(p, 0.72, 0.78)}`);
}

/* -------------------------------------------------------------------------
   Pieces
   ------------------------------------------------------------------------- */

/** Indigo, violet, rose-pink: the three states the scroll moves through,
 *  shown side by side when motion is off. */
const STATIC_COLOURS: Rgb[] = [
  LIQUID_STOPS[0].rgb,
  LIQUID_STOPS[1].rgb,
  LIQUID_STOPS[3].rgb,
];

const CAPTIONS = [
  "Steeped alone, it pours a deep blue-violet.",
  "Add a squeeze of lemon.",
  "It turns pink.",
];

/** The glass with its liquid. `color` fixes the fill for the static reduced
 *  motion version; without it the fill follows the scroll-driven properties. */
function Tumbler({
  glass,
  color,
  className,
}: {
  glass: ReactNode;
  color?: Rgb;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const deep = color ? css(color) : "var(--tb-liquid-deep)";
  const light = color ? css(lighten(color, 0.22)) : "var(--tb-liquid-light)";

  return (
    <div className={`relative ${className ?? ""}`}>
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <clipPath id={`clip-${id}`}>
            <path d={LIQUID_CLIP_PATH} />
          </clipPath>
          <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={light} />
            <stop offset="1" stopColor={deep} />
          </linearGradient>
        </defs>
        {/* The clip path bounds the fill; this rect only has to cover it.
            The tumbler is drawn flat-on, so the surface is the rect's straight
            top edge — a meniscus ellipse would read as a drawing error. */}
        <g clipPath={`url(#clip-${id})`}>
          <rect
            x="100"
            y={LIQUID_TOP}
            width="200"
            height={LIQUID_BOTTOM - LIQUID_TOP}
            fill={`url(#grad-${id})`}
          />
        </g>
      </svg>
      <div className="relative h-full w-full text-tb-ink">{glass}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------
   Section
   ------------------------------------------------------------------------- */

type ColourShiftProps = { glass: ReactNode; lemon: ReactNode };

export default function ColourShift({ glass, lemon }: ColourShiftProps) {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    if (reduced || !section) return;

    const mm = gsap.matchMedia();

    const pin = (distance: string) => () => {
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: `+=${distance}`,
        pin: true,
        // A little lag, so it reads as liquid rather than a slider.
        scrub: 0.5,
        invalidateOnRefresh: true,
        onUpdate: (self) => applyProgress(section, self.progress),
        onRefresh: (self) => applyProgress(section, self.progress),
      });
      return () => trigger.kill();
    };

    // The phone gets a shorter scroll but keeps the interaction — this is the
    // reason to open this page on a phone at all.
    mm.add("(min-width: 768px)", pin("250%"));
    mm.add("(max-width: 767px)", pin("180%"));

    return () => mm.revert();
  }, [reduced]);

  /* -- Reduced motion: same information, arranged rather than animated. --- */
  if (reduced) {
    return (
      <section className="tb-section" style={{ backgroundColor: css(BG_FROM) }}>
        <div className="mx-auto max-w-[76rem] px-6 md:px-10">
          <h2 className="text-center font-display text-2xl font-light text-tb-maroon">
            A squeeze of lemon changes everything
          </h2>
          <ul className="mt-20 grid gap-16 md:grid-cols-3">
            {CAPTIONS.map((caption, i) => (
              <li key={caption} className="text-center">
                <Tumbler
                  glass={glass}
                  color={STATIC_COLOURS[i]}
                  className="mx-auto aspect-square w-full max-w-[16rem]"
                />
                <p className="mt-8 font-display text-lg font-light text-tb-ink">
                  {caption}
                </p>
              </li>
            ))}
          </ul>
          <p className="measure mx-auto mt-16 text-center text-base text-tb-ink/80">
            The colour is a pH reaction. Lemon makes the water more acidic and
            the pigment answers.
          </p>
        </div>
      </section>
    );
  }

  /* -- The pinned scroll interaction. ------------------------------------ */
  const initial = {
    "--tb-liquid-deep": css(LIQUID_STOPS[0].rgb),
    "--tb-liquid-light": css(lighten(LIQUID_STOPS[0].rgb, 0.22)),
    "--tb-shift-bg": css(BG_FROM),
    "--tb-lemon-opacity": "0",
    "--tb-lemon-shift": "0px",
    "--tb-cap-1": "1",
    "--tb-cap-2": "0",
    "--tb-cap-3": "0",
    backgroundColor: "var(--tb-shift-bg)",
  } as CSSProperties;

  return (
    <section
      ref={sectionRef}
      style={initial}
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6"
    >
      <div className="relative flex w-full max-w-[40rem] justify-center">
        <Tumbler
          glass={glass}
          className="aspect-square w-[260px] md:w-[420px]"
        />

        <div
          aria-hidden="true"
          data-tb-lemon=""
          className="pointer-events-none absolute top-[6%] right-0 w-[88px] text-tb-ink md:right-[4%] md:w-[132px]"
          style={{
            opacity: "var(--tb-lemon-opacity)",
            transform: "translateX(var(--tb-lemon-shift))",
          }}
        >
          {lemon}
        </div>
      </div>

      {/* All three captions occupy the same box, so nothing reflows as they
          cross over. The text is present for assistive technology throughout —
          this is a visual sequence, not three separate facts. Without
          JavaScript the root layout's <noscript> styles stack them instead. */}
      <div data-tb-captions="" className="relative mt-12 h-24 w-full max-w-[34rem] md:mt-16">
        {CAPTIONS.map((caption, i) => (
          <p
            key={caption}
            data-tb-caption=""
            className="absolute inset-x-0 top-0 text-center font-display text-xl font-light text-tb-ink md:text-2xl"
            style={{ opacity: `var(--tb-cap-${i + 1})` }}
          >
            {caption}
          </p>
        ))}
      </div>
    </section>
  );
}
