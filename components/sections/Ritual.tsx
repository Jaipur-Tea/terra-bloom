import Link from "next/link";
import Reveal from "@/components/motion/Reveal";

/**
 * Measure, steep, pour — modular 3-card editorial Bento row.
 */
const STEPS = [
  {
    number: "01",
    cue: "Spoon",
    label: "Measure",
    body: "Use a spoon, not a guess. Too little and the cup is thin; too much and the flowers crowd each other and never open properly.",
  },
  {
    number: "02",
    cue: "Covered cup",
    label: "Steep",
    body: "Cover the cup while it sits. The aromatic oils leave with the steam, and an uncovered steep gives you a flatter cup for the same flowers.",
  },
  {
    number: "03",
    cue: "Strain",
    label: "Pour",
    body: "Strain it off the flowers when the time is up. Left in, they keep giving, and what they give last is the part you did not want.",
  },
] as const;

export default function Ritual() {
  return (
    <section className="tb-ritual py-10 lg:py-14" aria-labelledby="ritual">
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:items-end md:text-left">
          <div>
            <p className="smallcaps text-xs tracking-[0.16em] text-tb-gold-ink">
              Measure · Steep · Pour
            </p>
            <h2
              id="ritual"
              className="mt-2 font-display text-2xl font-light text-tb-maroon"
            >
              How to brew
            </h2>
          </div>

          <Link href="/brewing" className="tb-link text-base text-tb-maroon">
            Full brewing guide
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="relative mt-7 hidden items-center md:grid md:grid-cols-3 md:gap-6"
        >
          <div className="pointer-events-none absolute inset-x-[16%] top-1/2 h-px bg-tb-gold/55" />
          {STEPS.map((step) => (
            <div key={step.number} className="relative flex justify-center">
              <span className="h-2.5 w-2.5 rounded-full border border-tb-gold bg-tb-paper" />
            </div>
          ))}
        </div>

        <Reveal
          as="ul"
          itemAs="li"
          stagger={100}
          className="mt-6 grid items-stretch gap-4 md:mt-4 md:grid-cols-3 md:gap-5"
        >
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="flex h-full flex-col rounded-[2px] border border-tb-gold/45 bg-tb-paper/85 p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  aria-hidden="true"
                  className="font-display text-2xl font-light text-tb-gold-ink tabular-nums"
                >
                  {step.number}
                </span>
                <span className="smallcaps rounded-full border border-tb-gold/40 bg-tb-cream/70 px-3 py-0.5 text-micro tracking-[0.14em] text-tb-ink/80">
                  {step.cue}
                </span>
              </div>

              <h3 className="mt-2.5 font-display text-xl font-medium text-tb-maroon">
                {step.label}
              </h3>

              <p className="mt-1.5 text-note text-tb-ink/80">{step.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
