"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

/** A gold hairline that fills and empties on a 2.4s loop. Hidden once the
 *  visitor has scrolled past 100px, and never rendered under reduced motion. */
export default function ScrollCue() {
  const reduced = useReducedMotion();
  const [past, setPast] = useState(false);

  useEffect(() => {
    if (reduced) return;

    let ticking = false;
    const read = () => {
      setPast(window.scrollY > 100);
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduced]);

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
