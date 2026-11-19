import type { CSSProperties } from "react";
import CupMark from "@/components/brand/CupMark";
import Specimen from "@/components/botanical/Specimen";
import SplitLines from "@/components/motion/SplitLines";
import ScrollCue from "./ScrollCue";
import { heroGradient } from "@/lib/accent";
import {
  fromPrice,
  isPending,
  PRODUCT_LIQUOR_SWATCH,
  whatsappOrderHref,
  type Product,
} from "@/content/products";

type TeaHeroProps = {
  product: Product;
  /** Specimen drawn in the hero herbarium plate. */
  specimen: string;
  /** Accent watermark opacity for subtle background layering. */
  illustrationOpacity?: number;
  /** Widen the hero rule. Used where the accent sits close to paper. */
  goldEmphasis?: boolean;
};

export default function TeaHero({
  product,
  specimen,
  illustrationOpacity = 0.08,
  goldEmphasis = false,
}: TeaHeroProps) {
  const from = fromPrice(product);
  const swatch = PRODUCT_LIQUOR_SWATCH[product.slug];
  const isBlend = isPending(product.ingredients);
  const artVars = {
    "--tb-art": illustrationOpacity,
    "--tb-art-mobile": illustrationOpacity * 0.75,
  } as CSSProperties;

  return (
    <section
      id="tea-hero"
      className="relative flex min-h-0 items-center overflow-hidden pt-24 pb-10 lg:pt-28 lg:pb-12"
      style={{ background: heroGradient(product.accent) }}
    >
      <div
        aria-hidden="true"
        style={artVars}
        className="tb-hero-art pointer-events-none absolute inset-0 flex items-center justify-end text-tb-ink"
      >
        <Specimen
          name={specimen}
          className="h-[75svh] w-auto translate-x-[22%]"
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[76rem] items-center gap-10 px-6 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="text-center lg:text-left">
          <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <CupMark
              className="h-9 w-9 text-tb-maroon"
              draw
              sessionKey="cup-hero"
              strokeWidth={4}
            />
            <span className="smallcaps rounded-full border border-tb-gold/50 bg-tb-paper/80 px-3 py-1 text-micro tracking-[0.14em] text-tb-ink/80">
              {isBlend
                ? "Herbal blend · Caffeine-free · Jaipur"
                : "Whole flower · Caffeine-free · Jaipur"}
            </span>
          </div>

          <SplitLines
            text={product.name}
            delay={0}
            className="mx-auto mt-5 max-w-[16ch] font-display text-2xl font-light tracking-[0.02em] text-tb-maroon md:text-3xl lg:mx-0 lg:text-4xl"
          />

          <div
            className={`mx-auto my-5 h-px bg-tb-gold lg:mx-0 ${
              goldEmphasis ? "w-28" : "w-16"
            }`}
          />

          <p className="mx-auto max-w-[38ch] font-display text-xl font-light text-tb-ink italic lg:mx-0">
            {product.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 lg:justify-start">
            {from ? (
              <p className="font-display text-xl font-medium text-tb-maroon tabular-nums">
                From {from}
              </p>
            ) : null}
            <p className="smallcaps text-micro tracking-[0.14em] text-tb-ink/75 tabular-nums">
              {product.sizes.map((s) => s.label).join(" · ")}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-5 lg:justify-start">
            <a
              href={whatsappOrderHref(product, product.sizes[0])}
              target="_blank"
              rel="noopener noreferrer"
              className="tb-cta inline-block rounded-[2px] px-7 py-3 font-body text-base font-medium"
            >
              Order on WhatsApp
            </a>
            <a href="#order" className="tb-link text-base text-tb-maroon">
              Choose size
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[20rem] lg:max-w-[26rem]">
          <div className="rounded-[2px] border border-tb-gold/55 bg-tb-paper/80 p-3 shadow-[0_10px_30px_rgba(28,28,26,0.04)]">
            <div className="border border-tb-gold/35 bg-tb-paper/65 px-5 py-5 text-center lg:px-6 lg:py-7">
              <Specimen
                name={specimen}
                className="mx-auto h-36 w-36 text-tb-ink/85 lg:h-48 lg:w-48"
              />

              {swatch ? (
                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-t border-tb-gold/40 pt-3 text-micro text-tb-ink/75 tabular-nums">
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full border border-tb-ink/15"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span className="smallcaps tracking-[0.14em] text-tb-ink">
                      {swatch.label}
                    </span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="smallcaps tracking-[0.12em]">
                    {swatch.steepShort}
                  </span>
                </div>
              ) : null}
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
