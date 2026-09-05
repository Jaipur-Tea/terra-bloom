import Reveal from "@/components/motion/Reveal";
import { accentMix } from "@/lib/accent";
import { isPending, type Product } from "@/content/products";

type TastingNotesProps = {
  product: Product;
  /** How strongly the accent tints the band. Cream needs more than the other
   *  two: at 25% it is indistinguishable from paper and the band disappears. */
  tint?: number;
  /** Gold hairline above and below, to define a band whose fill is too close
   *  to paper to define itself. */
  hairlines?: boolean;
};

/** Flavour · Aroma · Body · In the cup, divided by gold hairlines. */
export default function TastingNotes({
  product,
  tint = 25,
  hairlines = false,
}: TastingNotesProps) {
  const entries = [
    { label: "Flavour", value: product.tastingNotes.flavour },
    { label: "Aroma", value: product.tastingNotes.aroma },
    { label: "Body", value: product.tastingNotes.body },
    { label: "In the cup", value: product.tastingNotes.liquor },
  ].filter((e) => !isPending(e.value));

  if (entries.length === 0) return null;

  return (
    <section
      className={[
        "tb-section",
        hairlines ? "border-y border-tb-gold" : "",
      ].join(" ")}
      style={{ backgroundColor: accentMix(product.accent, tint) }}
    >
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <Reveal
          as="ul"
          itemAs="li"
          stagger={80}
          className="grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
        >
          {entries.map((entry, i) => (
            <div
              key={entry.label}
              className={[
                "lg:pr-8",
                i > 0 ? "lg:border-l lg:border-tb-gold/60 lg:pl-8" : "",
              ].join(" ")}
            >
              <p className="smallcaps text-micro tracking-[0.16em] text-tb-ink/70">
                {entry.label}
              </p>
              <p className="mt-3 font-display text-xl font-medium text-tb-ink">
                {entry.value}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
