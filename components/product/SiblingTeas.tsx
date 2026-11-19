import Link from "next/link";
import Specimen from "@/components/botanical/Specimen";
import Reveal from "@/components/motion/Reveal";
import { accentMix } from "@/lib/accent";
import { PRODUCT_GLYPH, type Product } from "@/content/products";

export default function SiblingTeas({ siblings }: { siblings: Product[] }) {
  if (siblings.length === 0) return null;

  return (
    <section className="bg-tb-paper py-8 lg:py-10">
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <hr className="border-0 border-t border-tb-gold" />

        <Reveal>
          <h2 className="smallcaps mt-7 text-xs tracking-[0.16em] text-tb-ink/70">
            Also in the collection
          </h2>
        </Reveal>

        <Reveal
          as="ul"
          itemAs="li"
          stagger={80}
          className="mt-5 grid gap-5 md:grid-cols-2 md:gap-6"
        >
          {siblings.map((sibling) => {
            const borderClass =
              sibling.accent === "cream" ? "border-tb-gold/65" : "border-tb-gold/40";
            return (
              <Link
                key={sibling.slug}
                href={`/tea/${sibling.slug}`}
                className={`tb-card group block h-full rounded-[2px] border ${borderClass} px-6 py-6`}
                style={{
                  // Both tints are set up front so the hover only swaps which one
                  // the class uses — no colour is computed during the transition.
                  ["--tb-card-rest" as string]: accentMix(sibling.accent, 30),
                  ["--tb-card-hover" as string]: accentMix(sibling.accent, 50),
                }}
              >
                <Specimen
                  kind="glyph"
                  name={PRODUCT_GLYPH[sibling.slug] ?? "chamomile"}
                  className="h-12 w-12 text-tb-ink"
                />
                <h3 className="mt-3.5 font-display text-xl font-medium text-tb-maroon">
                  {sibling.name}
                </h3>
                <p className="measure mt-2 text-base text-tb-ink/80">
                  {sibling.tagline}
                </p>
                <span className="tb-link mt-4 inline-block text-base text-tb-maroon">
                  Read more
                </span>
              </Link>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
