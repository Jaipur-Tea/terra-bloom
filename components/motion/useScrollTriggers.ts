"use client";

import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { gsap } from "./gsap";
import { useReducedMotion } from "./useReducedMotion";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Registers GSAP ScrollTriggers scoped to an element, and reverts them on
 * unmount. Importing this pulls GSAP into the calling route's bundle only.
 *
 * Nothing is registered at all under reduced motion, so the page keeps whatever
 * static appearance the markup and CSS give it. CLAUDE.md §6.
 */
export function useScrollTriggers(
  setup: (context: gsap.Context) => void,
  scope: RefObject<HTMLElement | null>,
): void {
  // Latest-ref so a caller can pass an inline closure without re-registering
  // every trigger on each render. Written in an effect, never during render.
  const setupRef = useRef(setup);
  useIsomorphicLayoutEffect(() => {
    setupRef.current = setup;
  });

  const reduced = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    if (reduced) return;
    const element = scope.current;
    if (!element) return;

    const context = gsap.context((self) => setupRef.current(self), element);
    return () => context.revert();
  }, [reduced, scope]);
}
