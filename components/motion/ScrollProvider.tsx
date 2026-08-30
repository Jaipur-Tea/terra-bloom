"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useReducedMotion } from "./useReducedMotion";
import { killAllScrollTriggers } from "./scrollTriggerRegistry";
import { setLenisControls } from "./lenisRegistry";

/**
 * Mounts Lenis smooth scroll and owns ScrollTrigger teardown.
 *
 * Lenis does not initialise at all under reduced motion, and it is torn down
 * live if the setting is turned on while the page is open. What remains is
 * native scrolling — the site must stay fully navigable without it.
 *
 * On every route change all GSAP ScrollTriggers are killed. CLAUDE.md §6.
 */
export default function ScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      autoRaf: false,
    });

    let frame = requestAnimationFrame(function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    setLenisControls({
      stop: () => lenis.stop(),
      start: () => lenis.start(),
    });

    return () => {
      cancelAnimationFrame(frame);
      setLenisControls(null);
      lenis.destroy();
    };
  }, [reduced]);

  // Route change: drop every ScrollTrigger the previous page registered.
  // No-op when GSAP was never loaded.
  //
  // Scroll position is deliberately left alone. The App Router already resets
  // it on navigation, and Lenis patches window.scrollTo into a smooth animation
  // — doing it here as well makes the two fight and lands the page part-way.
  useEffect(() => {
    killAllScrollTriggers();
  }, [pathname]);

  return <>{children}</>;
}
