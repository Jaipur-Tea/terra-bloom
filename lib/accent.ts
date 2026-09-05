import { accentVar, type Accent } from "@/content/products";

/**
 * An accent mixed toward paper. Used instead of opacity so the colour is a real
 * value rather than a translucent layer — translucent accents pick up whatever
 * is behind them, and the contrast ratios in CLAUDE.md §3 were measured against
 * solid mixes.
 */
export function accentMix(accent: Accent, percent: number): string {
  return `color-mix(in srgb, ${accentVar[accent]} ${percent}%, var(--color-tb-paper))`;
}

/** The hero wash: accent at 55% at the top, resolved to paper by 70% down. */
export function heroGradient(accent: Accent): string {
  return `linear-gradient(to bottom, ${accentMix(accent, 55)} 0%, ${accentMix(
    accent,
    18,
  )} 38%, var(--color-tb-paper) 70%)`;
}
