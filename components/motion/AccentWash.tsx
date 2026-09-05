"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useIsDesktop, useReducedMotion } from "./useReducedMotion";
import { TB_EASE } from "./Reveal";

const EASE_CSS = `cubic-bezier(${TB_EASE.join(", ")})`;

/**
 * The last route any AccentWash instance saw. A wash is a *transition*, so it
 * must not play on a first load — that is the cup stroke-draw's moment. One
 * instance is mounted per page and unmounts on navigation, so this cannot be
 * component state; module scope survives client-side route changes.
 */
let lastWashedPath: string | null = null;

type AccentWashProps = {
  /** Any CSS colour. Pass the incoming page's accent. */
  color: string;
  /** Length of the sweep. The fade that follows is half this again, so the
   *  total is 1.5x. Shortened from 600 to 400 after seeing it between two real
   *  tea pages: at 600 the incoming hero was a flat slab of accent for a full
   *  900ms, which read as a page load rather than a transition. */
  duration?: number;
};

/**
 * Sweeps the incoming accent colour across the viewport on route change, then
 * fades out. CLAUDE.md §6.2.
 *
 * Fixed, `aria-hidden`, and `pointer-events: none` at every moment. Disabled
 * entirely below 768px and under reduced motion — in both cases this renders
 * nothing at all.
 *
 * Driven straight through the Web Animations API rather than a `motion`
 * component: there is no React state to sequence, and the overlay's resting
 * state is a plain inline `scaleX(0)`, so nothing is visible if the animation
 * never runs.
 */
export default function AccentWash({ color, duration = 400 }: AccentWashProps) {
  const reduced = useReducedMotion();
  const isDesktop = useIsDesktop();
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const previous = lastWashedPath;
    lastWashedPath = pathname;

    if (reduced || !isDesktop) return;
    // First load, or the effect re-running for a route already washed.
    if (previous === null || previous === pathname) return;

    const element = ref.current;
    if (!element) return;

    // Sweep and fade are one animation with per-keyframe easing rather than two
    // chained on a `finish` listener. A listener would be torn off by this
    // effect's own cleanup under StrictMode's double-invoke, while the guard
    // above stops a replacement being created — and the wash would never fade.
    element.animate(
      [
        { transform: "scaleX(0)", opacity: 1, easing: EASE_CSS },
        { transform: "scaleX(1)", opacity: 1, offset: 2 / 3, easing: "linear" },
        { transform: "scaleX(1)", opacity: 0 },
      ],
      { duration: duration * 1.5, fill: "forwards" },
    );
  }, [pathname, reduced, isDesktop, duration]);

  if (reduced || !isDesktop) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 origin-left"
      style={{ backgroundColor: color, transform: "scaleX(0)" }}
    />
  );
}
