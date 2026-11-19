"use client";

import {
  useCallback,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useIsomorphicLayoutEffect } from "@/components/motion/hooks";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { LIQUID_BOTTOM, LIQUID_CLIP_PATH, LIQUID_TOP } from "./glassGeometry";

/* -------------------------------------------------------------------------
   Colour & pH interpolation
   ------------------------------------------------------------------------- */

type Rgb = [number, number, number];

const LIQUID_STOPS: { at: number; rgb: Rgb }[] = [
  { at: 0, rgb: [46, 42, 107] }, //   #2E2A6B deep indigo
  { at: 0.45, rgb: [91, 58, 158] }, // #5B3A9E violet
  { at: 0.7, rgb: [156, 63, 134] }, // #9C3F86 magenta
  { at: 1, rgb: [194, 65, 123] }, //   #C2417B rose-pink
];

const DROP_STOPS = [
  { drops: 0, progress: 0, ph: 7.4, stage: "Deep indigo" },
  { drops: 1, progress: 0.45, ph: 5.6, stage: "Violet" },
  { drops: 2, progress: 0.7, ph: 4.2, stage: "Magenta" },
  { drops: 3, progress: 1, ph: 3.1, stage: "Rose-pink" },
] as const;

/** Lavender and rose, each mixed 40% over paper. */
const BG_FROM: Rgb = [230, 225, 240];
const BG_TO: Rgb = [243, 227, 224];

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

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

function dropsToProgress(drops: number): number {
  const d = Math.max(0, Math.min(3, drops));
  for (let i = 0; i < DROP_STOPS.length - 1; i += 1) {
    const a = DROP_STOPS[i];
    const b = DROP_STOPS[i + 1];
    if (d <= b.drops) {
      const t = (d - a.drops) / (b.drops - a.drops);
      return a.progress + (b.progress - a.progress) * t;
    }
  }
  return 1;
}

function progressToDrops(progress: number): number {
  const p = clamp01(progress);
  for (let i = 0; i < DROP_STOPS.length - 1; i += 1) {
    const a = DROP_STOPS[i];
    const b = DROP_STOPS[i + 1];
    if (p <= b.progress) {
      const t = (p - a.progress) / (b.progress - a.progress);
      return Number((a.drops + (b.drops - a.drops) * t).toFixed(1));
    }
  }
  return 3;
}

function describeProgress(progress: number) {
  const p = clamp01(progress);
  let phNum = 3.1;
  let stage = "Rose-pink";

  for (let i = 0; i < DROP_STOPS.length - 1; i += 1) {
    const a = DROP_STOPS[i];
    const b = DROP_STOPS[i + 1];
    if (p <= b.progress) {
      const t = (p - a.progress) / (b.progress - a.progress);
      phNum = a.ph + (b.ph - a.ph) * t;
      break;
    }
  }

  if (p < 0.25) stage = "Deep indigo";
  else if (p < 0.58) stage = "Violet";
  else if (p < 0.85) stage = "Magenta";
  else stage = "Rose-pink";

  return {
    ph: phNum.toFixed(1),
    stage,
    drops: progressToDrops(p),
  };
}

/** Writes all visual values directly to CSS custom properties. */
function applyProgress(element: HTMLElement, p: number) {
  const clamped = clamp01(p);
  const base = liquidAt(clamped);
  element.style.setProperty("--tb-liquid-deep", css(base));
  element.style.setProperty("--tb-liquid-light", css(lighten(base, 0.22)));
  element.style.setProperty("--tb-shift-bg", css(mix(BG_FROM, BG_TO, clamped)));

  const lemon = ramp(clamped, 0.3, 0.42);
  element.style.setProperty("--tb-lemon-opacity", `${lemon}`);
  element.style.setProperty("--tb-lemon-shift", `${-20 * lemon}px`);

  element.style.setProperty("--tb-cap-1", `${1 - ramp(clamped, 0.24, 0.3)}`);
  element.style.setProperty(
    "--tb-cap-2",
    `${ramp(clamped, 0.38, 0.44) * (1 - ramp(clamped, 0.56, 0.62))}`,
  );
  element.style.setProperty("--tb-cap-3", `${ramp(clamped, 0.72, 0.78)}`);
}

/* -------------------------------------------------------------------------
   Pieces
   ------------------------------------------------------------------------- */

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
   Section — Dual-Mode pH Alchemy Lab (scroll pin + interactive lemon drops)
   ------------------------------------------------------------------------- */

type ColourShiftProps = { glass: ReactNode; lemon: ReactNode };

export default function ColourShift({ glass, lemon }: ColourShiftProps) {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef(0);
  const manualOverrideRef = useRef<number | null>(null);
  const lastScrollRef = useRef(0);
  const tweenFrameRef = useRef(0);

  const [readout, setReadout] = useState(() => ({
    drops: 0,
    ph: "7.4",
    stage: "Deep indigo",
  }));

  const syncReadout = useCallback((p: number) => {
    const next = describeProgress(p);
    setReadout((prev) =>
      prev.ph === next.ph && prev.stage === next.stage && prev.drops === next.drops
        ? prev
        : next,
    );
  }, []);

  const setDrops = useCallback(
    (nextDrops: number, animate: boolean) => {
      const target = dropsToProgress(nextDrops);
      manualOverrideRef.current = target;
      syncReadout(target);

      const section = sectionRef.current;
      if (!section) {
        progressRef.current = target;
        return;
      }

      if (tweenFrameRef.current) cancelAnimationFrame(tweenFrameRef.current);

      if (!animate || reduced) {
        progressRef.current = target;
        applyProgress(section, target);
        return;
      }

      const start = progressRef.current;
      const startAt = performance.now();
      const duration = 340;

      const step = (now: number) => {
        const t = Math.min(1, (now - startAt) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = start + (target - start) * eased;
        progressRef.current = current;
        applyProgress(section, current);
        if (t < 1) {
          tweenFrameRef.current = requestAnimationFrame(step);
        } else {
          tweenFrameRef.current = 0;
        }
      };

      tweenFrameRef.current = requestAnimationFrame(step);
    },
    [reduced, syncReadout],
  );

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    if (reduced || !section) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void import("@/components/motion/gsap").then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;
      const mm = gsap.matchMedia();

      const handleScroll = (p: number) => {
        if (manualOverrideRef.current !== null) {
          if (Math.abs(p - lastScrollRef.current) > 0.025) {
            manualOverrideRef.current = null;
          } else {
            lastScrollRef.current = p;
            return;
          }
        }
        lastScrollRef.current = p;
        progressRef.current = p;
        applyProgress(section, p);
        syncReadout(p);
      };

      const pin = (distance: string) => () => {
        const trigger = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: `+=${distance}`,
          pin: true,
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => handleScroll(self.progress),
          onRefresh: (self) => handleScroll(self.progress),
        });
        return () => trigger.kill();
      };

      mm.add("(min-width: 768px)", pin("45%"));
      mm.add("(max-width: 767px)", pin("40%"));
      ScrollTrigger.refresh();
      cleanup = () => mm.revert();
    });

    return () => {
      cancelled = true;
      if (tweenFrameRef.current) cancelAnimationFrame(tweenFrameRef.current);
      cleanup?.();
    };
  }, [reduced, syncReadout]);

  /* -- Reduced motion: static 3-glass triptych + interactive drop preview -- */
  if (reduced) {
    const activeIndex =
      readout.drops >= 2.5 ? 2 : readout.drops >= 0.8 ? 1 : 0;
    return (
      <section className="py-12 lg:py-16" style={{ backgroundColor: css(BG_FROM) }}>
        <div className="mx-auto max-w-[76rem] px-6 md:px-10">
          <h2 className="text-center font-display text-2xl font-light text-tb-maroon">
            A squeeze of lemon changes everything
          </h2>

          <div className="mt-8 flex flex-col items-center gap-4">
            <div
              aria-live="polite"
              className="rounded-full border border-tb-gold bg-tb-paper px-4 py-1.5 text-micro smallcaps tracking-[0.14em] text-tb-maroon tabular-nums"
            >
              pH {readout.ph} · {readout.stage}
            </div>
            <div
              role="group"
              aria-label="Add lemon drops"
              className="flex flex-wrap justify-center gap-2"
            >
              {DROP_STOPS.map((stop) => {
                const active = Math.round(readout.drops) === stop.drops;
                return (
                  <button
                    key={stop.drops}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDrops(stop.drops, false)}
                    className={[
                      "rounded-full border px-4 py-1.5 text-micro smallcaps tracking-[0.14em]",
                      active
                        ? "border-tb-maroon bg-tb-maroon text-tb-paper"
                        : "border-tb-gold bg-tb-paper text-tb-ink",
                    ].join(" ")}
                  >
                    {stop.drops === 0
                      ? "0 drops"
                      : `${stop.drops} ${stop.drops === 1 ? "drop" : "drops"}`}
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {CAPTIONS.map((caption, i) => (
              <li
                key={caption}
                className={[
                  "rounded-[2px] p-4 text-center",
                  activeIndex === i
                    ? "border border-tb-maroon bg-tb-paper/80"
                    : "border border-transparent",
                ].join(" ")}
              >
                <Tumbler
                  glass={glass}
                  color={STATIC_COLOURS[i]}
                  className="mx-auto aspect-square w-full max-w-[13rem]"
                />
                <p className="mt-5 font-body text-lg text-tb-ink">{caption}</p>
              </li>
            ))}
          </ul>

          <p className="measure mx-auto mt-10 text-center text-base text-tb-ink/80">
            The colour is a pH reaction. Lemon makes the water more acidic and
            the pigment answers.
          </p>
        </div>
      </section>
    );
  }

  /* -- Dual scroll-pinned + interactive pH Lab ------------------------------ */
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
    <div className="w-full overflow-x-clip">
      <section
        ref={sectionRef}
        style={initial}
        className="relative flex min-h-[min(74svh,590px)] w-full max-w-full flex-col items-center justify-center overflow-hidden px-6 py-8"
      >
        <h2 className="sr-only">A squeeze of lemon changes everything</h2>

        <div
          aria-live="polite"
          className="mb-3 rounded-full border border-tb-gold bg-tb-paper/90 px-4 py-1.5 text-micro smallcaps tracking-[0.14em] text-tb-maroon tabular-nums"
        >
          pH {readout.ph} · {readout.stage}
        </div>

        <div className="relative flex w-full max-w-[30rem] justify-center">
          <Tumbler
            glass={glass}
            className="aspect-square w-[170px] md:w-[230px]"
          />

          <div
            aria-hidden="true"
            data-tb-lemon=""
            className="pointer-events-none absolute top-[6%] right-0 w-[56px] text-tb-ink md:right-[4%] md:w-[78px]"
            style={{
              opacity: "var(--tb-lemon-opacity)",
              transform: "translateX(var(--tb-lemon-shift))",
            }}
          >
            {lemon}
          </div>
        </div>

        <div
          data-tb-captions=""
          className="relative mt-3 h-12 w-full max-w-[32rem] md:mt-4"
        >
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

        <div className="mt-4 flex w-full max-w-[26rem] flex-col items-center gap-3 rounded-[2px] border border-tb-gold/60 bg-tb-paper/85 px-4 py-3">
          <div className="flex w-full items-center justify-between gap-3">
            <label
              htmlFor="tb-lemon-drops-slider"
              className="smallcaps text-micro tracking-[0.14em] text-tb-ink/80"
            >
              Add lemon drops
            </label>
            <span className="smallcaps text-micro tracking-[0.14em] text-tb-maroon tabular-nums">
              {readout.drops} / 3 drops
            </span>
          </div>

          <input
            id="tb-lemon-drops-slider"
            type="range"
            min={0}
            max={3}
            step={0.1}
            value={readout.drops}
            onChange={(event) => setDrops(Number(event.target.value), false)}
            aria-label="Lemon drops added"
            className="h-2 w-full cursor-pointer accent-tb-maroon"
          />

          <div
            role="group"
            aria-label="Lemon drop presets"
            className="flex flex-wrap justify-center gap-2"
          >
            {DROP_STOPS.map((stop) => {
              const active = Math.abs(readout.drops - stop.drops) < 0.35;
              return (
                <button
                  key={stop.drops}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDrops(stop.drops, true)}
                  className={[
                    "rounded-full border px-3 py-1 text-micro smallcaps tracking-[0.12em] transition-[background-color,color,border-color] duration-[160ms] ease-tb",
                    active
                      ? "border-tb-maroon bg-tb-maroon text-tb-paper"
                      : "border-tb-gold/60 bg-tb-paper text-tb-ink/80 hover:border-tb-maroon hover:text-tb-maroon",
                  ].join(" ")}
                >
                  {stop.drops === 0
                    ? "0 drops"
                    : `${stop.drops} ${stop.drops === 1 ? "drop" : "drops"}`}
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
