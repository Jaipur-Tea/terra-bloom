"use client";

import { useState, type ReactNode } from "react";

const PRESETS = [
  { label: "Whole flower", value: 90 },
  { label: "Compare 50 / 50", value: 50 },
  { label: "Tea bag dust", value: 10 },
] as const;

function splitSummary(split: number): string {
  if (split >= 65) {
    return "Whole flower heads keep aromatic oils sealed inside the petals until hot water opens them.";
  }
  if (split <= 35) {
    return "Broken fragments and stem dust expose surfaces to the air early, leaving a flatter cup.";
  }
  return "Balanced view: whole chamomile flower heads on the left against the broken fragments that fill a bag.";
}

export default function WholeFlowersCompare({
  wholeArt,
  fragmentsArt,
}: {
  wholeArt: ReactNode;
  fragmentsArt: ReactNode;
}) {
  const [split, setSplit] = useState(62);

  return (
    <div>
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-tb-gold/60 bg-tb-paper">
        {/* Right/base layer: tea bag fragments */}
        <div className="absolute inset-0 flex items-center justify-center bg-tb-cream/45 p-8">
          <div className="h-40 w-40 text-tb-ink/75 sm:h-52 sm:w-52">
            {fragmentsArt}
          </div>
          <span className="smallcaps absolute top-3 right-3 rounded-[2px] border border-tb-gold/45 bg-tb-paper/90 px-2.5 py-1 text-micro tracking-[0.14em] text-tb-ink">
            What fills a tea bag
          </span>
        </div>

        {/* Left/clipped layer: whole chamomile head */}
        <div
          className="absolute inset-0 flex items-center justify-center bg-[color-mix(in_srgb,var(--color-tb-cream-deep)_55%,var(--color-tb-paper))] p-8"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <div className="h-40 w-40 text-tb-ink sm:h-52 sm:w-52">
            {wholeArt}
          </div>
          <span className="smallcaps absolute top-3 left-3 rounded-[2px] border border-tb-gold/60 bg-tb-paper/95 px-2.5 py-1 text-micro tracking-[0.14em] text-tb-maroon">
            What we sell
          </span>
        </div>

        {/* Visual split hairline & handle (purely decorative; controlled by range input) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-tb-gold"
          style={{ left: `${split}%` }}
        >
          <span className="absolute top-1/2 left-1/2 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-tb-gold bg-tb-paper text-micro text-tb-maroon shadow-sm">
            ↔
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(event) => setSplit(Number(event.target.value))}
          aria-label="Compare whole chamomile flower head and tea bag fragments"
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize appearance-none bg-transparent [&::-moz-range-thumb]:h-8 [&::-moz-range-thumb]:w-8 [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent [&::-webkit-slider-thumb]:h-8 [&::-webkit-slider-thumb]:w-8 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-transparent"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Comparison presets">
        {PRESETS.map((preset) => {
          const active = Math.abs(split - preset.value) <= 12;
          return (
            <button
              key={preset.label}
              type="button"
              aria-pressed={active}
              onClick={() => setSplit(preset.value)}
              className={[
                "rounded-full border px-4 py-1.5 text-micro smallcaps tracking-[0.14em] transition-[background-color,color,border-color] duration-[180ms] ease-tb",
                active
                  ? "border-tb-maroon bg-tb-maroon text-tb-paper"
                  : "border-tb-gold/60 bg-tb-paper text-tb-ink/80 hover:border-tb-maroon hover:text-tb-maroon",
              ].join(" ")}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-3 text-fine text-tb-ink/75">
        {splitSummary(split)}
      </p>
    </div>
  );
}
