import Specimen from "@/components/botanical/Specimen";
import Reveal from "@/components/motion/Reveal";

/**
 * The argument for the product, made as a pair of drawings.
 *
 * The case is about flavour, aroma, and what is physically in the packet. It
 * does not say what plastic does in a body, because we do not know and it is
 * not ours to claim. CLAUDE.md §1.3.
 */
export default function WholeFlowers() {
  return (
    <section className="tb-section bg-tb-paper" aria-labelledby="whole-flowers">
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <Reveal>
          <h2
            id="whole-flowers"
            className="text-center font-display text-2xl font-light text-tb-maroon"
          >
            Whole flowers, not dust
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-16 md:grid-cols-2 md:gap-12">
          <Reveal>
            <figure className="text-center">
              <Specimen
                name="chamomile"
                className="mx-auto h-64 w-64 text-tb-ink md:h-80 md:w-80"
                draw
                startOnView
              />
              <figcaption className="smallcaps mt-8 text-micro tracking-[0.16em] text-tb-ink/70">
                What we sell
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={120}>
            <figure className="text-center">
              <Specimen
                kind="object"
                name="fragments"
                className="mx-auto h-64 w-64 text-tb-ink md:h-80 md:w-80"
                draw
                startOnView
              />
              <figcaption className="smallcaps mt-8 text-micro tracking-[0.16em] text-tb-ink/70">
                What fills a tea bag
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal>
          <div className="measure mx-auto mt-20 space-y-6 text-lg text-tb-ink">
            <p>
              A dried flower keeps its aromatic oils while it is still whole.
              Break it up and the surfaces that held them are opened to the air,
              and most of what you were buying leaves before the packet does.
            </p>
            <p>
              What fills a tea bag is what is left after the whole heads have
              been taken out: fragments, stem, and dust. It brews fast and
              strong because there is so much surface, and it tastes flat
              because there is so little left in it. Many of those bags are made
              with plastic polymers, which is a second reason we do not use one.
            </p>
            <p>
              Ours go into the pouch whole. There is no bag between the flower
              and the water, and you can see exactly what you are about to
              drink.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
