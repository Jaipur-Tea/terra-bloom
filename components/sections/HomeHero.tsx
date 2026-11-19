import Link from "next/link";
import Specimen from "@/components/botanical/Specimen";
import CupMark from "@/components/brand/CupMark";
import SplitLines from "@/components/motion/SplitLines";
import ScrollCue from "@/components/product/ScrollCue";
import { PRODUCT_LIQUOR_SWATCH, products } from "@/content/products";

const CUP_SESSION_KEY = "cup-home";
const CUP_DRAW_MS = 1400;

const WORDMARK_CLASS =
  "mt-4 font-display text-3xl font-light tracking-[0.14em] text-tb-maroon uppercase lg:text-4xl";

/**
 * Split-screen editorial title spread. Server-rendered so the wordmark paints
 * immediately with zero first-visit delay.
 */
export default function HomeHero() {
  return (
    <section className="tb-home-hero relative flex min-h-0 items-center overflow-hidden pt-22 pb-10 lg:min-h-[min(78svh,680px)] lg:pt-24 lg:pb-12">
      <div className="mx-auto grid w-full max-w-[76rem] items-center gap-7 px-6 md:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div className="text-center lg:text-left">
          <p className="smallcaps text-xs tracking-[0.16em] text-tb-gold-ink">
            Jaipur · Small-batch botanical boutique
          </p>

          <SplitLines text="Terra Bloom" delay={0} className={WORDMARK_CLASS} />

          <div className="mx-auto my-6 h-px w-20 bg-tb-gold lg:mx-0" />

          <p className="mx-auto max-w-[32ch] font-display text-xl font-light text-tb-ink italic lg:mx-0">
            Flowers dried whole, and steeped that way.
          </p>

          <p className="measure mx-auto mt-4 text-base text-tb-ink/80 lg:mx-0">
            Three caffeine-free herbal infusions packed loose in the pouch, with
            no bag between the flower and the water.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-6 lg:justify-start">
            <Link
              href="/shop"
              className="tb-cta inline-block rounded-[2px] px-8 py-3.5 font-body text-base font-medium"
            >
              Explore the three teas
            </Link>
            <Link href="/brewing" className="tb-link text-base text-tb-maroon">
              How to brew
            </Link>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[23rem] lg:max-w-[28rem]">
          <div className="rounded-[2px] border border-tb-gold/60 bg-tb-paper/85 p-3 shadow-[0_12px_36px_rgba(28,28,26,0.04)]">
            <div className="relative overflow-hidden border border-tb-gold/40 bg-[radial-gradient(circle_at_50%_42%,color-mix(in_srgb,var(--color-tb-cream-deep)_45%,var(--color-tb-paper))_0%,var(--color-tb-paper)_76%)] px-5 py-5 text-center lg:px-8 lg:py-10">
              <div aria-hidden="true">
                <Specimen
                  name="chamomile"
                  className="pointer-events-none absolute -right-10 -bottom-10 h-56 w-56 text-tb-ink opacity-[0.07]"
                />
              </div>

              <CupMark
                className="relative mx-auto h-24 w-24 text-tb-maroon lg:h-32 lg:w-32"
                draw
                sessionKey={CUP_SESSION_KEY}
                duration={CUP_DRAW_MS}
                strokeWidth={3}
              />

              <div className="relative mt-4 border-t border-tb-gold/45 pt-4">
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center gap-2.5"
                >
                  {products.map((p) => {
                    const swatch = PRODUCT_LIQUOR_SWATCH[p.slug];
                    return swatch ? (
                      <span
                        key={p.slug}
                        className="h-2.5 w-2.5 rounded-full border border-tb-ink/15"
                        style={{ backgroundColor: swatch.hex }}
                      />
                    ) : null;
                  })}
                </div>
                <p className="smallcaps mt-3 text-micro tracking-[0.14em] text-tb-ink/70">
                  Botanical teas · Whole dried flowers
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden lg:block">
        <ScrollCue />
      </div>
    </section>
  );
}
