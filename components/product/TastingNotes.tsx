import Reveal from "@/components/motion/Reveal";
import { accentMix } from "@/lib/accent";
import {
  isPending,
  PRODUCT_LIQUOR_SWATCH,
  type Product,
} from "@/content/products";

type TastingNotesProps = {
  product: Product;
  /** How strongly the accent tints the band. */
  tint?: number;
  /** Gold hairline above and below, to define a band cleanly. */
  hairlines?: boolean;
};

/** Asymmetric 4-cell Bento tasting ledger featuring a liquor colour swatch. */
export default function TastingNotes({
  product,
  tint = 25,
  hairlines = false,
}: TastingNotesProps) {
  const liquor = isPending(product.tastingNotes.liquor)
    ? null
    : product.tastingNotes.liquor;

  const secondary = [
    { label: "Flavour", value: product.tastingNotes.flavour },
    { label: "Aroma", value: product.tastingNotes.aroma },
    { label: "Body", value: product.tastingNotes.body },
  ].filter((e): e is { label: string; value: string } => !isPending(e.value));

  if (!liquor && secondary.length === 0) return null;

  const swatch = PRODUCT_LIQUOR_SWATCH[product.slug];

  return (
    <section
      className={[
        "py-8 lg:py-10",
        hairlines ? "border-y border-tb-gold" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ backgroundColor: accentMix(product.accent, tint) }}
    >
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <Reveal>
          <h2 className="smallcaps mb-5 text-xs tracking-[0.16em] text-tb-ink/70">
            Tasting notes
          </h2>
        </Reveal>

        <Reveal>
          <div className="grid gap-4 lg:grid-cols-12">
            {liquor ? (
              <div className="flex flex-col justify-between rounded-[2px] border border-tb-gold/55 bg-tb-paper/85 p-4 lg:col-span-5 lg:p-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="smallcaps text-micro tracking-[0.16em] text-tb-ink/70">
                    In the cup
                  </span>
                  {swatch ? (
                    <span
                      aria-hidden="true"
                      className="h-10 w-10 rounded-full border border-tb-gold/60 shadow-inner"
                      style={{ backgroundColor: swatch.hex }}
                    />
                  ) : null}
                </div>

                <div className="mt-4">
                  <p className="font-display text-2xl font-light text-tb-maroon">
                    {liquor}
                  </p>
                  {swatch ? (
                    <p className="mt-2 text-fine text-tb-ink/75 tabular-nums">
                      Steeps in {swatch.steepShort}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : null}

            <ul
              className={[
                "grid gap-4 sm:grid-cols-2",
                liquor ? "lg:col-span-7" : "lg:col-span-12",
              ].join(" ")}
            >
              {secondary.map((entry, i) => (
                <li
                  key={entry.label}
                  className={[
                    "rounded-[2px] border border-tb-gold/45 bg-tb-paper/80 p-4 lg:p-5",
                    i === 0 && secondary.length === 3 ? "sm:col-span-2" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <p className="smallcaps text-micro tracking-[0.16em] text-tb-ink/70">
                    {entry.label}
                  </p>
                  <p className="mt-2 font-display text-xl font-medium text-tb-ink">
                    {entry.value}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
