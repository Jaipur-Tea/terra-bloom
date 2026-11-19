import Specimen from "@/components/botanical/Specimen";
import Reveal from "@/components/motion/Reveal";
import WholeFlowersCompare from "./WholeFlowersCompare";

/**
 * The argument for the product, made as an interactive comparison frame beside
 * concise prose. Zero medical claims and zero banned leaf phrasing.
 */
export default function WholeFlowers() {
  return (
    <section
      className="bg-tb-paper py-10 lg:py-14"
      aria-labelledby="whole-flowers"
    >
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <Reveal>
          <div className="text-center lg:text-left">
            <p className="smallcaps text-xs tracking-[0.16em] text-tb-gold-ink">
              Inside the pouch
            </p>
            <h2
              id="whole-flowers"
              className="mt-2 font-display text-2xl font-light text-tb-maroon"
            >
              Whole flowers, not dust
            </h2>
          </div>
        </Reveal>

        <div className="mt-6 grid items-center gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <Reveal>
            <WholeFlowersCompare
              wholeArt={
                <Specimen name="chamomile" className="h-full w-full" />
              }
              fragmentsArt={
                <Specimen
                  kind="object"
                  name="fragments"
                  className="h-full w-full"
                />
              }
            />
          </Reveal>

          <Reveal delay={100}>
            <div className="measure space-y-3 text-note text-tb-ink lg:text-base">
              <p>
                A dried flower keeps its aromatic oils while it is still whole.
                Break it up and the surfaces that held them are opened to the
                air, and most of what you were buying leaves before the packet
                does.
              </p>
              <p>
                What fills a tea bag is what is left after the whole heads have
                been taken out: fragments, stem, and dust. It brews fast and
                strong because there is so much surface, and it tastes flat
                because there is so little left in it. Many of those bags are
                made with plastic polymers, which is a second reason we do not
                use one.
              </p>
              <p>
                Ours go into the pouch whole. There is no bag between the flower
                and the water, and you can see exactly what you are about to
                drink.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
