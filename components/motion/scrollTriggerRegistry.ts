/**
 * A tiny indirection so ScrollProvider can sweep GSAP ScrollTriggers on route
 * change without statically importing GSAP.
 *
 * GSAP + ScrollTrigger is roughly 70 KB and only two pages need it. Importing
 * it into the root layout would put it in every bundle, which the performance
 * floor in CLAUDE.md §1.5 will not tolerate. Instead, the GSAP module registers
 * its sweeper here the first time it is loaded, and `killOrphanedScrollTriggers`
 * is a no-op on pages that never pulled GSAP in.
 *
 * Ownership rule: every ScrollTrigger belongs to the component that created it,
 * and that component reverts it on unmount. The sweep removes only orphans —
 * triggers whose element is no longer in the document — so it can never destroy
 * the triggers of the page being navigated to.
 */

type Sweeper = () => void;

let sweeper: Sweeper | null = null;

export function setScrollTriggerSweeper(fn: Sweeper): void {
  sweeper = fn;
}

export function killOrphanedScrollTriggers(): void {
  sweeper?.();
}
