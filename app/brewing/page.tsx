import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import Specimen from "@/components/botanical/Specimen";
import Reveal from "@/components/motion/Reveal";
import { brewing, PENDING, products } from "@/content/products";

export const metadata: Metadata = {
  title: "Brewing — Terra Bloom",
  description:
    "How to brew whole dried flowers: water, quantity, time, covering the cup, and steeping again.",
};

/** The principles. Deliberately free of numbers — those live per product in
 *  content/products.ts and are pulled into the table below, so there is
 *  exactly one place to change them. */
const PRINCIPLES = [
  {
    heading: "Water",
    body: "Most of ours take a full rolling boil. A whole flower head arrives closed, and it takes real heat to open one and get at what is inside. A blend with softer petals in it is better just off the boil, where a hard boil would scald them. The per-tea figures are in the table.",
  },
  {
    heading: "Quantity",
    body: "Whole flowers take up far more room than the broken fragments in a bag, so a spoon of them weighs much less than you expect. Measure by the spoon rather than by eye, and give them space to open — crowded flowers never fully unfurl.",
  },
  {
    heading: "Time",
    body: "Five minutes is the floor for most whole flowers, because the water has to get inside a closed head before anything happens. Under-steeping is the more common mistake by a wide margin.",
  },
  {
    heading: "Cover the cup",
    body: "This is the most useful thing on this page. Most of what you smell in a cup is carried by aromatic oils, and those oils leave with the steam. Put a saucer or a lid over the cup while it steeps and they condense and fall back in. Leave it open and the same flowers give you a flatter, thinner cup.",
  },
  {
    heading: "Again",
    body: "Whole flowers have more left in them after one steep than a bag does, so a second cup is usually worth making. Give it a few minutes longer than the first — there is less to give and it comes out more slowly.",
  },
] as const;

/** A brewing row, or null where the field is PENDING. Never renders a cell
 *  with an em dash in a table: the column is simply empty. */
function cell(value: string | null | undefined) {
  return value && value !== PENDING ? value : null;
}

export default function BrewingPage() {
  const rows = products.map((product) => {
    const brew = brewing(product);
    return {
      product,
      water: brew ? cell(`${brew.waterTempLabel} · ${brew.waterTempC}°C`) : null,
      quantity: brew ? cell(brew.quantity) : null,
      steep: brew ? cell(`${brew.steepMinutes} minutes`) : null,
      again: brew ? cell(brew.resteep) : null,
    };
  });

  return (
    <>
      <section className="tb-section bg-tb-paper">
        <div className="mx-auto max-w-[76rem] px-6 md:px-10">
          <PageHeader
            title="How to brew"
            intro="Whole flowers behave differently from what comes out of a bag. Five things are worth knowing, and one of them matters more than the rest."
          />

          <div className="mt-20 max-w-[60ch] space-y-16">
            {PRINCIPLES.map((principle, i) => (
              <Reveal key={principle.heading} delay={i * 60}>
                <div>
                  <h2 className="font-display text-xl font-medium text-tb-maroon">
                    {principle.heading}
                  </h2>
                  <p className="mt-4 text-lg leading-[1.8] text-tb-ink">
                    {principle.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="tb-section bg-tb-paper pt-0!">
        <div className="mx-auto max-w-[76rem] px-6 md:px-10">
          <Specimen
            kind="object"
            name="divider-sprig"
            className="mx-auto h-8 w-full max-w-[26rem] text-tb-gold"
          />

          <Reveal>
            <h2 className="mt-16 text-center font-display text-2xl font-light text-tb-maroon">
              Tea by tea
            </h2>
          </Reveal>

          {/* Scrolls inside itself rather than pushing the page wide. */}
          <div className="mt-16 overflow-x-auto">
            <table className="w-full min-w-[44rem] border-collapse text-left">
              <caption className="sr-only">
                Water, quantity, steep time and re-steep guidance for each tea
              </caption>
              <thead>
                <tr className="border-b border-tb-gold">
                  {["Tea", "Water", "Quantity", "Steep", "Again"].map((h) => (
                    <th
                      key={h}
                      scope="col"
                      className="smallcaps py-4 pr-6 text-micro tracking-[0.16em] font-normal text-tb-ink/70"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.product.slug}
                    className="border-b border-tb-gold/40 align-top"
                  >
                    <th scope="row" className="py-6 pr-6 font-normal">
                      <Link
                        href={`/tea/${row.product.slug}`}
                        className="tb-link font-display text-lg font-medium text-tb-maroon"
                      >
                        {row.product.shortName}
                      </Link>
                    </th>
                    <td className="py-6 pr-6 text-note text-tb-ink">{row.water}</td>
                    <td className="py-6 pr-6 text-note text-tb-ink">{row.quantity}</td>
                    <td className="py-6 pr-6 text-note text-tb-ink">{row.steep}</td>
                    <td className="py-6 pr-6 text-note text-tb-ink">{row.again}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-8 text-center text-fine text-tb-ink/70">
            Guidance, not gospel. Adjust to your cup.
          </p>
        </div>
      </section>
    </>
  );
}
