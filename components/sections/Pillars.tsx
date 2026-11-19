import Specimen from "@/components/botanical/Specimen";
import Reveal from "@/components/motion/Reveal";

/**
 * Three marks, three words. No heading, no explanatory copy.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * THESE LABELS ARE THE OWNER'S AND MATCH THE PACKAGING EXACTLY.
 *
 * They were queried once against CLAUDE.md §1.3 — "Antioxidants-rich" is a
 * nutrient-content claim and "Microplastics-free" is a packaging claim, and at
 * the time of writing the project holds no compositional or packaging data to
 * substantiate either (Sleeping Beauty's `ingredients` is still PENDING). The
 * owner reviewed that and instructed that the packaging wording be restored
 * verbatim. That is their call to make.
 *
 * Do not "fix" these in a later pass. If they need to change, it is a decision
 * for the owner, not a lint.
 * ─────────────────────────────────────────────────────────────────────────
 */
const PILLARS = [
  {
    glyph: "bloom",
    label: "Antioxidants-rich",
    provenance: "Whole flower heads",
  },
  {
    glyph: "drop",
    label: "Caffeine-free",
    provenance: "Small-batch Jaipur",
  },
  {
    glyph: "pouch",
    label: "Microplastics-free",
    provenance: "Zero plastic bags",
  },
] as const;

/** Milliseconds between each glyph starting to draw. */
const GLYPH_STAGGER = 120;

export default function Pillars() {
  return (
    <section
      className="border-y border-tb-gold/60 bg-tb-paper py-1.5"
      aria-label="What is in the packet"
    >
      <div className="border-y border-tb-gold/30 py-5 lg:py-8">
        <div className="mx-auto max-w-[76rem] px-6 md:px-10">
          <Reveal
            as="ul"
            itemAs="li"
            stagger={GLYPH_STAGGER}
            className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-0 md:divide-x md:divide-tb-gold/40"
          >
            {PILLARS.map((pillar, i) => (
              <div
                key={pillar.label}
                className="flex items-center justify-start gap-4 px-4 text-left md:justify-center"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-tb-gold">
                  <Specimen
                    kind="glyph"
                    name={pillar.glyph}
                    className="h-5 w-5 text-tb-ink"
                    draw
                    startOnView
                    duration={900}
                    delay={i * GLYPH_STAGGER}
                  />
                </span>
                <div>
                  <p className="smallcaps text-micro tracking-[0.16em] text-tb-ink">
                    {pillar.label}
                  </p>
                  <p className="text-fine text-tb-ink/70">{pillar.provenance}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
