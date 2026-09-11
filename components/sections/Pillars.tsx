import Specimen from "@/components/botanical/Specimen";
import Reveal from "@/components/motion/Reveal";

/**
 * Four marks, four words. No heading, no explanatory copy.
 *
 * Every label here is something the project can actually evidence from
 * content/products.ts. See the note in app/page.tsx about the labels this
 * replaced.
 */
const PILLARS = [
  { glyph: "bloom", label: "Whole flowers" },
  { glyph: "drop", label: "Caffeine-free" },
  { glyph: "pouch", label: "Loose in the pouch" },
  { glyph: "cup", label: "Small batch" },
] as const;

/** Milliseconds between each glyph starting to draw. */
const GLYPH_STAGGER = 120;

export default function Pillars() {
  return (
    <section className="tb-section bg-tb-paper" aria-label="What is in the packet">
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <Reveal
          as="ul"
          itemAs="li"
          stagger={GLYPH_STAGGER}
          className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4"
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
