import Specimen from "@/components/botanical/Specimen";
import Reveal from "@/components/motion/Reveal";

/**
 * Measure, steep, pour — as a sequence rather than a pinned moment. Butterfly
 * Pea's colour shift is the site's one held interaction and repeating the
 * device would spend its impact.
 *
 * Deliberately carries no temperatures or times. Those live on the product
 * pages and the brewing guide, in one place each.
 */
const STEPS = [
  {
    number: "01",
    label: "Measure",
    body: "Use a spoon, not a guess. Too little and the cup is thin; too much and the flowers crowd each other and never open properly.",
  },
  {
    number: "02",
    label: "Steep",
    body: "Cover the cup while it sits. The aromatic oils leave with the steam, and an uncovered steep gives you a flatter cup for the same flowers.",
  },
  {
    number: "03",
    label: "Pour",
    body: "Strain it off the flowers when the time is up. Left in, they keep giving, and what they give last is the part you did not want.",
  },
] as const;

/** Milliseconds. Step, sprig, step, sprig, step — so it reads left to right. */
const BEAT = 240;

/** The connector between steps. `md:mt-6` sits it on the numeral's optical
 *  centre rather than the top of the column. */
function Sprig({ delay }: { delay: number }) {
  return (
    <li aria-hidden="true" className="hidden items-center md:mt-6 md:flex">
      <Specimen
        kind="object"
        name="divider-sprig"
        className="h-6 w-full text-tb-gold"
        draw
        startOnView
        duration={600}
        delay={delay}
      />
    </li>
  );
}

export default function Ritual() {
  return (
    <section className="tb-ritual tb-section" aria-labelledby="ritual">
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <h2
          id="ritual"
          className="text-center font-display text-2xl font-light text-tb-maroon"
        >
          How to brew
        </h2>

        {/* Steps and sprigs are interleaved into one flat list so the grid
            can space them as a single row, and so neither needs a wrapping
            fragment. */}
        <ul className="mt-20 grid gap-16 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-start md:gap-8">
          {STEPS.flatMap((step, i) => {
            const items = [];
            if (i > 0) {
              items.push(
                <Sprig key={`sprig-${step.number}`} delay={i * 2 * BEAT - BEAT} />,
              );
            }
            items.push(
              <li key={step.number}>
                <Reveal delay={i * 2 * BEAT}>
                  <div className="text-center">
                    {/* Decorative: the list order and the step names already
                        carry the sequence, so assistive technology skips it. */}
                    <p
                      aria-hidden="true"
                      className="font-display text-3xl font-light text-tb-gold/40"
                    >
                      {step.number}
                    </p>
                    <h3 className="mt-4 font-display text-xl font-medium text-tb-maroon">
                      {step.label}
                    </h3>
                    <p className="mx-auto mt-4 max-w-[34ch] text-note text-tb-ink/80">
                      {step.body}
                    </p>
                  </div>
                </Reveal>
              </li>,
            );
            return items;
          })}
        </ul>
      </div>
    </section>
  );
}
