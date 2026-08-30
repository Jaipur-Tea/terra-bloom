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
  /** Path `d` strings. Supply these or `children`, not both. */
  paths?: string[];
  /** An inline <svg>. Every path inside is drawn. */
  children?: React.ReactNode;
  viewBox?: string;
  duration?: number;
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
  viewBox = "0 0 200 200",
  duration = 1400,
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

    // Each path takes 60% of the budget; the remaining 40% is spread as delay
    // so the mark builds up rather than appearing all at once.
    const per = duration * 0.6;
    const gap = targets.length > 1 ? (duration * 0.4) / (targets.length - 1) : 0;

    const animations = targets.map((path, i) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
      return path.animate(
        [{ strokeDashoffset: `${length}` }, { strokeDashoffset: "0" }],
        { duration: per, delay: i * gap, easing: EASE_CSS, fill: "forwards" },
      );
    });

    if (sessionKey) {
      try {
        window.sessionStorage.setItem(sessionKey, "1");
      } catch {
        // Non-fatal: the mark simply draws again next navigation.
      }
    }

    return () => {
      for (const a of animations) a.cancel();
      finish();
    };
  }, [reduced, duration, replay, sessionKey]);

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {paths?.map((d, i) => <path key={i} d={d} />)}
      {children}
    </svg>
  );
}
