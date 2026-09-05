import type { CSSProperties } from "react";
import CupMark from "@/components/brand/CupMark";
import Specimen from "@/components/botanical/Specimen";
import SplitLines from "@/components/motion/SplitLines";
import ScrollCue from "./ScrollCue";
import { heroGradient } from "@/lib/accent";
import type { Product } from "@/content/products";

type TeaHeroProps = {
  product: Product;
  /** Specimen drawn behind the text, bleeding off the right edge. */
  specimen: string;
  /** Ink opacity of that drawing on desktop. Cream needs more than the other
   *  two: its accent sits so close to paper that the page loses its structure
   *  without the drawing carrying more of it. */
  illustrationOpacity?: number;
  /** Widen the hero rule. Used where the accent is too close to paper to carry
   *  the page's structure on its own, so the gold has to. */
  goldEmphasis?: boolean;
};

export default function TeaHero({
  product,
  specimen,
  illustrationOpacity = 0.08,
  goldEmphasis = false,
}: TeaHeroProps) {
  const artVars = {
    "--tb-art": illustrationOpacity,
    "--tb-art-mobile": illustrationOpacity * 0.75,
  } as CSSProperties;

  return (
    <section
      className="relative flex min-h-svh items-center overflow-hidden"
      style={{ background: heroGradient(product.accent) }}
    >
      {/* Bleeding off the right edge on desktop; centred behind the text, and
          fainter, on phones. */}
      <div
        aria-hidden="true"
        style={artVars}
        className="tb-hero-art pointer-events-none absolute inset-0 flex items-center justify-center text-tb-ink lg:justify-end"
      >
        <Specimen
          name={specimen}
          className="h-[80svh] w-auto lg:h-[120svh] lg:translate-x-[22%]"
        />
      </div>

      <div className="tb-offset relative z-10 w-full py-32 text-center lg:text-left">
        <div className="flex justify-center lg:justify-start">
          <CupMark
            className="h-12 w-12 text-tb-maroon"
            draw
            sessionKey="cup-hero"
            strokeWidth={4}
          />
        </div>

        <p className="smallcaps mt-8 text-xs tracking-[0.16em] text-tb-ink/70">
          Herbal infusion · Caffeine-free
        </p>

        <SplitLines
          text={product.name}
          className="mx-auto mt-4 max-w-[16ch] font-display text-2xl font-light tracking-[0.02em] text-tb-maroon md:text-3xl lg:mx-0 lg:text-4xl"
        />

        <div
          className={`mx-auto my-8 h-px bg-tb-gold lg:mx-0 ${
            goldEmphasis ? "w-32" : "w-16"
          }`}
        />

        <p className="font-display text-xl font-light text-tb-ink italic">
          {product.tagline}
        </p>
      </div>

      <ScrollCue />
    </section>
  );
}
