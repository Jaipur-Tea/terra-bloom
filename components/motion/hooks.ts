"use client";

import { useEffect, useLayoutEffect, useState } from "react";

/** useLayoutEffect warns during SSR; fall back to useEffect on the server. */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** True once window.scrollY passes `threshold`, throttled via rAF. */
export function useScrolledPast(threshold: number, disabled = false): boolean {
  const [past, setPast] = useState(false);

  useEffect(() => {
    if (disabled) return;

    let frame = 0;
    let ticking = false;

    const read = () => {
      setPast(window.scrollY > threshold);
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      frame = requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [threshold, disabled]);

  return disabled ? false : past;
}
