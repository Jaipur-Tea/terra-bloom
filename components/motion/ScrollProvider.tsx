"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useReducedMotion } from "./useReducedMotion";
import { killOrphanedScrollTriggers } from "./scrollTriggerRegistry";
import { setLenisControls } from "./lenisRegistry";

/**
 * Mounts Lenis smooth scroll and owns ScrollTrigger teardown.
 *
 * Lenis does not initialise at all under reduced motion, and it is torn down
 * live if the setting is turned on while the page is open. What remains is
 * native scrolling — the site must stay fully navigable without it.
 *
 * On every route change, ScrollTriggers left behind by the previous page are
 * killed. CLAUDE.md §6.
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

  // Route change: sweep up ScrollTriggers whose element has left the page.
  // No-op when GSAP was never loaded.
  //
  // Ownership lives with the component. Whatever creates a trigger reverts it
  // on unmount (gsap.context / gsap.matchMedia), and a route change unmounts the
  // old page. This sweep is only the safety net for one that did not, and it
  // never touches a trigger whose element is still in the document — so it is
  // correct on mount and correct whichever order React runs this effect in
  // relative to the new page's own. Killing *every* trigger here destroyed the
  // incoming page's pin: first on mount, then on every later navigation.
  //
  // Scroll position is deliberately left alone. The App Router already resets
  // it on navigation, and Lenis patches window.scrollTo into a smooth animation
  // — doing it here as well makes the two fight and lands the page part-way.
  useEffect(() => {
    killOrphanedScrollTriggers();
  }, [pathname]);

  return <>{children}</>;
}
