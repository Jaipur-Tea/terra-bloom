"use client";

import { useScrolledPast } from "@/components/motion/hooks";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

/** A gold hairline that fills and empties on a 2.4s loop. Hidden once the
 *  visitor has scrolled past 100px, and never rendered under reduced motion. */
export default function ScrollCue() {
  const reduced = useReducedMotion();
  const past = useScrolledPast(100, reduced);

  if (reduced || past) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-10 flex justify-center"
    >
      <span className="tb-cue block h-10 w-px bg-tb-gold" />
    </div>
  );
}
