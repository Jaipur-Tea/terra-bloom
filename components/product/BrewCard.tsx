import Reveal from "@/components/motion/Reveal";
import SteepTimer from "./SteepTimer";
import {
  brewing as brewingOf,
  formatBrewSteep,
  formatBrewWater,
  isPending,
  PRODUCT_LIQUOR_SWATCH,
  type Product,
} from "@/content/products";

/** A small corner flourish, mirrored into each top corner of the card. */
function CornerFiligree({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M2 14C2 7 7 2 14 2" />
      <path d="M2 22C6 22 10 19 12 14" />
      <path d="M22 2C22 6 19 10 14 12" />
      <path d="M14 14A2 2 0 1 0 18 14A2 2 0 1 0 14 14Z" />
    </svg>
  );
}

export default function BrewCard({ product }: { product: Product }) {
  const brew = brewingOf(product);
  if (!brew) return null;

  const rows = [
    { label: "Water", value: formatBrewWater(brew) },
    { label: "Quantity", value: isPending(brew.quantity) ? null : brew.quantity },
    { label: "Steep", value: formatBrewSteep(brew) },
    { label: "Again", value: isPending(brew.resteep) ? null : brew.resteep },
  ].filter((r): r is { label: string; value: string } => Boolean(r.value));

  if (rows.length === 0) return null;

  const defaultSeconds =
    PRODUCT_LIQUOR_SWATCH[product.slug]?.defaultSteepSeconds ?? 300;

  return (
    <section className="bg-tb-paper py-8 lg:py-10">
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <Reveal>
          <div>
            <h2 className="text-center font-display text-2xl font-light text-tb-maroon">
              How we brew it
            </h2>

            <div className="relative mx-auto mt-6 max-w-[56rem] rounded-[2px] border border-tb-gold bg-tb-paper px-5 py-6 shadow-[inset_0_1px_10px_rgba(28,28,26,0.05)] md:px-8 md:py-7">
              <CornerFiligree className="absolute top-3 left-3 h-8 w-8 text-tb-gold" />
              <CornerFiligree className="absolute top-3 right-3 h-8 w-8 -scale-x-100 text-tb-gold" />

              <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10">
                <div>
                  <dl>
                    {rows.map((row, i) => (
                      <div
                        key={row.label}
                        className={[
                          "flex flex-col gap-1 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8",
                          i > 0 ? "border-t border-tb-gold/40" : "pt-1",
                        ].join(" ")}
                      >
                        <dt className="smallcaps text-micro tracking-[0.16em] text-tb-ink/70">
                          {row.label}
                        </dt>
                        <dd className="font-body text-lg font-medium text-tb-ink tabular-nums sm:text-right">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {brew.covered ? (
                    <p className="mt-2 border-t border-tb-gold/40 pt-4 text-note text-tb-ink/70 italic">
                      Keep the cup covered while it steeps. The aromatic oils
                      that carry most of the scent evaporate with the steam; an
                      uncovered steep gives a flatter, thinner cup.
                    </p>
                  ) : null}

                  {brew.note ? (
                    <p className="mt-3 text-note text-tb-ink/70 italic">
                      {brew.note}
                    </p>
                  ) : null}
                </div>

                <div className="border-t border-tb-gold/40 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <SteepTimer
                    defaultSeconds={defaultSeconds}
                    teaName={product.shortName}
                    covered={brew.covered}
                  />
                </div>
              </div>
            </div>

            <p className="mt-5 text-center text-fine text-tb-ink/70">
              Guidance, not gospel. Adjust to your cup.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
