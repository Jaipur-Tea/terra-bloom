import type { Metadata } from "next";
import Specimen from "@/components/botanical/Specimen";
import Reveal from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Story — Terra Bloom",
  description: "A small tea boutique in Jaipur. Three teas, whole flowers.",
  alternates: { canonical: "/story" },
  openGraph: {
    title: "Story — Terra Bloom",
    description: "A small tea boutique in Jaipur. Three teas, whole flowers.",
    url: "/story",
  },
};

/**
 * PLACEHOLDER COPY — awaiting the owner's own words.
 *
 * Written only from what the project can evidence: Jaipur, three products,
 * whole flowers, WhatsApp ordering, a small operation. No founding date, no
 * family history, no farms, no sourcing relationships, no named people, and no
 * reference to the earlier trading name. Every sentence below can be checked
 * against CLAUDE.md or content/products.ts.
 */
const STORY = [
  "Terra Bloom is a small tea boutique in Jaipur.",
  "We sell three things. Chamomile on its own, whole flower heads with the stems and the dust taken out. Butterfly pea, which people buy for its colour and drink for how little it asks of the cup. And one blend, built around chamomile, for the end of the day.",
  "That is the entire range, and keeping it this small is deliberate. Three teas can be looked at by hand, one pouch at a time. A wider catalogue could not be, not by us.",
  "What we care about most is what physically goes into the pouch. Flowers dried whole and left whole, because a broken flower has already given up most of what you were buying. No bag, because a bag is one more thing between the flower and the water, and because you cannot see through it.",
  "We are a boutique, not a factory. For now everything is sold one conversation at a time, over WhatsApp.",
];

export default function StoryPage() {
  return (
    <section className="tb-section relative overflow-hidden bg-tb-paper">
      {/* Bleeding off the right edge, well behind the text. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 hidden -translate-y-1/2 translate-x-1/3 text-tb-ink opacity-[0.07] lg:block"
      >
        <Specimen name="lavender" className="h-[120svh] w-auto" />
      </div>

      <div className="relative mx-auto max-w-[76rem] px-6 md:px-10">
        <Reveal>
          <div className="max-w-[60ch]">
            <h1 className="font-display text-2xl font-light text-tb-maroon md:text-3xl">
              Our story
            </h1>

            <div className="mt-12 space-y-8">
              {STORY.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-[1.8] text-tb-ink">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
