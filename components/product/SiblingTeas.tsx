import Link from "next/link";
import Specimen from "@/components/botanical/Specimen";
import Reveal from "@/components/motion/Reveal";
import { accentMix } from "@/lib/accent";
import type { Product } from "@/content/products";

/** Glyph used on each sibling card. Keyed by slug so a missing entry is
 *  obvious rather than silently falling back to the wrong drawing. */
const GLYPHS: Record<string, string> = {
  "butterfly-pea": "butterfly-pea",
  "premium-chamomile": "chamomile",
  "sleeping-beauty": "sleeping-beauty",
};

export default function SiblingTeas({ siblings }: { siblings: Product[] }) {
  if (siblings.length === 0) return null;

  return (
    <section className="tb-section bg-tb-paper">
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <hr className="border-0 border-t border-tb-gold" />

        <Reveal
          as="ul"
          itemAs="li"
          stagger={80}
          className="mt-16 grid gap-8 md:grid-cols-2"
        >
          {siblings.map((sibling) => (
            <Link
              key={sibling.slug}
              href={`/tea/${sibling.slug}`}
              className="tb-card group block h-full rounded-[2px] px-8 py-12"
              style={{
                // Both tints are set up front so the hover only swaps which one
                // the class uses — no colour is computed during the transition.
                ["--tb-card-rest" as string]: accentMix(sibling.accent, 30),
                ["--tb-card-hover" as string]: accentMix(sibling.accent, 50),
              }}
            >
              <Specimen
                kind="glyph"
                name={GLYPHS[sibling.slug] ?? "chamomile"}
                className="h-16 w-16 text-tb-ink"
              />
              <h2 className="mt-6 font-display text-xl font-medium text-tb-maroon">
                {sibling.name}
              </h2>
              <p className="measure mt-3 text-base text-tb-ink/80">
                {sibling.tagline}
              </p>
              <span className="tb-link mt-6 inline-block text-base text-tb-maroon">
                Read more
              </span>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
