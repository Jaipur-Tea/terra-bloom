/**
 * A tiny indirection so ScrollProvider can kill every GSAP ScrollTrigger on
 * route change without statically importing GSAP.
 *
 * GSAP + ScrollTrigger is roughly 70 KB and only two pages need it. Importing
 * it into the root layout would put it in every bundle, which the performance
 * floor in CLAUDE.md §1.5 will not tolerate. Instead, the GSAP module registers
 * its killer here the first time it is loaded, and `killAllScrollTriggers` is a
 * no-op on pages that never pulled GSAP in.
 */

type Killer = () => void;

let killer: Killer | null = null;

export function setScrollTriggerKiller(fn: Killer): void {
  killer = fn;
}

export function killAllScrollTriggers(): void {
  killer?.();
}
