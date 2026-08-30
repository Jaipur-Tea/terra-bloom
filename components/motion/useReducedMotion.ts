"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/**
 * The single source of truth for reduced motion.
 *
 * Every motion primitive, plus Lenis and every GSAP path, gates on this hook so
 * there is one place to audit. `motion`'s own reduced-motion handling only
 * covers `motion` components — it does nothing for Lenis or ScrollTrigger — so
 * it is deliberately not relied on. CLAUDE.md §6.
 *
 * Implemented with useSyncExternalStore so the server snapshot is explicit and
 * hydration cannot mismatch: the server and the client's first render both
 * return false, and the real value arrives in the same commit as subscription.
 */

function subscribe(onChange: () => void): () => void {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getSnapshot(): boolean {
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot(): boolean {
  return false;
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

const DESKTOP = "(min-width: 768px)";

function subscribeDesktop(onChange: () => void): () => void {
  const media = window.matchMedia(DESKTOP);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getDesktopSnapshot(): boolean {
  return window.matchMedia(DESKTOP).matches;
}

/** True at 768px and above. The accent wash and any parallax are desktop-only.
 *  CLAUDE.md §6. Server snapshot is false so mobile is the assumed default. */
export function useIsDesktop(): boolean {
  return useSyncExternalStore(subscribeDesktop, getDesktopSnapshot, getServerSnapshot);
}

const neverChanges = () => () => {};
const onClient = () => true;

/** False during SSR and the hydrating render, true afterwards. Needed before
 *  touching `document` — for a portal, say — without a hydration mismatch. */
export function useIsClient(): boolean {
  return useSyncExternalStore(neverChanges, onClient, getServerSnapshot);
}
