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
  { glyph: "bloom", label: "Antioxidants-rich" },
  { glyph: "drop", label: "Caffeine-free" },
  { glyph: "pouch", label: "Microplastics-free" },
] as const;

/** Milliseconds between each glyph starting to draw. */
const GLYPH_STAGGER = 120;

export default function Pillars() {
  return (
    <section className="tb-section bg-tb-paper" aria-label="What is in the packet">
      {/* Narrower than the page container: across the full 76rem three marks
          read as three lonely items rather than one group. */}
      <div className="mx-auto max-w-[56rem] px-6 md:px-10">
        <Reveal
          as="ul"
          itemAs="li"
          stagger={GLYPH_STAGGER}
          className="grid grid-cols-1 gap-12 md:grid-cols-3"
        >
          {PILLARS.map((pillar, i) => (
            <div key={pillar.label} className="flex flex-col items-center text-center">
              <span className="grid h-14 w-14 place-items-center rounded-full border border-tb-gold">
                <Specimen
                  kind="glyph"
                  name={pillar.glyph}
                  className="h-6 w-6 text-tb-ink"
                  draw
                  startOnView
                  duration={900}
                  delay={i * GLYPH_STAGGER}
                />
              </span>
              <p className="smallcaps mt-5 text-micro tracking-[0.16em] text-tb-ink/70">
                {pillar.label}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
