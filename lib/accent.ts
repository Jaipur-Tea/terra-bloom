import { accentVar, type Accent } from "@/content/products";

const SURFACE_VAR: Record<Accent, string> = {
  rose: accentVar.rose,
  cream: "var(--color-tb-cream-deep)",
  lavender: accentVar.lavender,
};

/**
 * An accent mixed toward paper. Used instead of opacity so the colour is a real
 * value rather than a translucent layer — translucent accents pick up whatever
 * is behind them, and the contrast ratios in CLAUDE.md §3 were measured against
 * solid mixes.
 *
 * Cream uses a deeper parchment tone (--color-tb-cream-deep) with boosted mix
 * weight so Chamomile cards and bands separate visibly from #FAF7F0 paper
 * while keeping ink/70 >= 5.6:1 and maroon >= 8.8:1.
 */
export function accentMix(accent: Accent, percent: number): string {
  const effective =
    accent === "cream" ? Math.min(100, Math.round(percent * 1.9)) : percent;
  return `color-mix(in srgb, ${SURFACE_VAR[accent]} ${effective}%, var(--color-tb-paper))`;
}

/** The hero wash: accent at 55% at the top, resolved to paper by 70% down. */
export function heroGradient(accent: Accent): string {
  return `linear-gradient(to bottom, ${accentMix(accent, 55)} 0%, ${accentMix(
    accent,
    18,
  )} 38%, var(--color-tb-paper) 70%)`;
}
