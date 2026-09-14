"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "./useReducedMotion";
import { TB_EASE } from "./Reveal";

/** useLayoutEffect warns during SSR; the dash setup must run before paint on
 *  the client so the finished art never flashes. */
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const EASE_CSS = `cubic-bezier(${TB_EASE.join(", ")})`;

type DrawSVGProps = {
  /** Path `d` strings. Supply these, `children`, or `html` — not more than one. */
  paths?: string[];
  /** Inline SVG children. Every path inside is drawn. */
  children?: React.ReactNode;
  /** Pre-serialised SVG markup, from a file read on the server. Used instead of
   *  `children` so illustration files can be inlined without a parser. */
  html?: string;
  viewBox?: string;
  duration?: number;
  /** Milliseconds before drawing starts. */
  delay?: number;
  /** Milliseconds between paths. Defaults to spreading 40% of `duration`
   *  across them. */
  stagger?: number;
  /** Wait until the element enters the viewport instead of drawing on mount. */
  startOnView?: boolean;
  /** Draw again on every mount, ignoring sessionKey. */
  replay?: boolean;
  /** When set, the animation runs once per browser session. This is what stops
   *  the logo redrawing on every navigation. CLAUDE.md §6.1. */
  sessionKey?: string;
  className?: string;
  strokeWidth?: number;
  /** Accessible name. Omit for purely decorative marks, which are hidden. */
  title?: string;
};

/**
 * Draws SVG strokes by animating `stroke-dashoffset` from the path's own length
 * to zero. Length is measured at runtime with `getTotalLength()`, so it is
 * correct for whatever art is dropped in.
 *
 * Under reduced motion the finished paths render with no animation at all. With
 * JavaScript off, the markup is already the finished art — the dash setup is
 * only ever applied by the effect.
 */
export default function DrawSVG({
  paths,
  children,
  html,
  viewBox = "0 0 200 200",
  duration = 1400,
  delay = 0,
  stagger,
  startOnView = false,
  replay = false,
  sessionKey,
  className,
  strokeWidth = 3,
  title,
}: DrawSVGProps) {
  const ref = useRef<SVGSVGElement | null>(null);
  const reduced = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const svg = ref.current;
    if (!svg) return;

    const targets = Array.from(
      svg.querySelectorAll<SVGPathElement>("path"),
    ).filter((p) => typeof p.getTotalLength === "function");

    const finish = () => {
      for (const p of targets) {
        p.style.strokeDasharray = "";
        p.style.strokeDashoffset = "";
      }
    };

    if (reduced) {
      finish();
      return;
    }

    if (sessionKey && !replay) {
      let alreadyDrawn = false;
      try {
        alreadyDrawn = window.sessionStorage.getItem(sessionKey) !== null;
      } catch {
        // Private mode or blocked storage: draw it, that is the safe default.
      }
      if (alreadyDrawn) {
        finish();
        return;
      }
    }

    // Hide the strokes before paint, so nothing flashes while we wait for the
    // element to scroll into view. Every length is read before any style is
    // written: interleaving the two forced a fresh layout for each path.
    const lengths = targets.map((path) => path.getTotalLength());
    targets.forEach((path, i) => {
      path.style.strokeDasharray = `${lengths[i]}`;
      path.style.strokeDashoffset = `${lengths[i]}`;
    });

    let animations: Animation[] = [];
    let observer: IntersectionObserver | undefined;

    const run = () => {
      // Each path takes 60% of the budget; the remaining 40% is spread as delay
      // so the drawing builds up rather than appearing all at once.
      const per = duration * 0.6;
      const gap =
        stagger ??
        (targets.length > 1 ? (duration * 0.4) / (targets.length - 1) : 0);

      animations = targets.map((path, i) =>
        path.animate(
          [{ strokeDashoffset: `${lengths[i]}` }, { strokeDashoffset: "0" }],
          {
            duration: per,
            delay: delay + i * gap,
            easing: EASE_CSS,
            fill: "forwards",
          },
        ),
      );

      if (sessionKey) {
        try {
          window.sessionStorage.setItem(sessionKey, "1");
        } catch {
          // Non-fatal: the mark simply draws again next navigation.
        }
      }
    };

    if (startOnView && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          observer?.disconnect();
          run();
        },
        { threshold: 0.15 },
      );
      observer.observe(svg);
    } else {
      run();
    }

    return () => {
      observer?.disconnect();
      for (const a of animations) a.cancel();
      finish();
    };
  }, [reduced, duration, delay, stagger, startOnView, replay, sessionKey]);

  const shared = {
    ref,
    viewBox,
    className,
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    role: title ? ("img" as const) : undefined,
    "aria-hidden": title ? undefined : true,
    focusable: "false",
  } satisfies React.SVGProps<SVGSVGElement> & { ref: typeof ref };

  // React forbids children alongside dangerouslySetInnerHTML, so the two
  // sources are mutually exclusive branches rather than one tree.
  if (html !== undefined) {
    return <svg {...shared} dangerouslySetInnerHTML={{ __html: html }} />;
  }

  return (
    <svg {...shared}>
      {title ? <title>{title}</title> : null}
      {paths?.map((d, i) => <path key={i} d={d} />)}
      {children}
    </svg>
  );
}
