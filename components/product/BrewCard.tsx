import Reveal from "@/components/motion/Reveal";
import { brewing as brewingOf, isPending, type Product } from "@/content/products";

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
    {
      label: "Water",
      value: isPending(brew.waterTempLabel)
        ? null
        : `${brew.waterTempLabel} · ${brew.waterTempC}°C`,
    },
    { label: "Quantity", value: brew.quantity },
    {
      label: "Steep",
      value: brew.steepMinutes ? `${brew.steepMinutes} minutes` : null,
    },
    { label: "Again", value: brew.resteep },
  ].filter((r): r is { label: string; value: string } =>
    Boolean(r.value) && !isPending(r.value),
  );

  if (rows.length === 0) return null;

  return (
    <section className="tb-section bg-tb-paper">
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <Reveal>
          <div>
            <h2 className="text-center font-display text-2xl font-light text-tb-maroon">
              How we brew it
            </h2>

            <div className="relative mx-auto mt-12 max-w-[44rem] rounded-[2px] border border-tb-gold bg-tb-paper px-8 py-10 shadow-[inset_0_1px_10px_rgba(28,28,26,0.05)] md:px-12">
              <CornerFiligree className="absolute top-3 left-3 h-8 w-8 text-tb-gold" />
              <CornerFiligree className="absolute top-3 right-3 h-8 w-8 -scale-x-100 text-tb-gold" />

              <dl>
                {rows.map((row, i) => (
                  <div
                    key={row.label}
                    className={[
                      "flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8",
                      i > 0 ? "border-t border-tb-gold/40" : "pt-2",
                    ].join(" ")}
                  >
                    <dt className="smallcaps text-micro tracking-[0.16em] text-tb-ink/70">
                      {row.label}
                    </dt>
                    <dd className="font-display text-lg font-medium text-tb-ink sm:text-right">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {brew.covered ? (
                <p className="mt-2 border-t border-tb-gold/40 pt-5 text-note text-tb-ink/70 italic">
                  Keep the cup covered while it steeps. The aromatic oils that
                  carry most of the scent evaporate with the steam; an uncovered
                  steep gives a flatter, thinner cup.
                </p>
              ) : null}

              {brew.note ? (
                <p className="mt-4 text-note text-tb-ink/70 italic">
                  {brew.note}
                </p>
              ) : null}
            </div>

            <p className="mt-6 text-center text-fine text-tb-ink/70">
              Guidance, not gospel. Adjust to your cup.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
