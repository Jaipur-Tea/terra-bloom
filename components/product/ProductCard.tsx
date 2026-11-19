import Link from "next/link";
import Specimen from "@/components/botanical/Specimen";
import { accentMix } from "@/lib/accent";
import {
  fromPrice,
  PRODUCT_GLYPH,
  PRODUCT_LIQUOR_SWATCH,
  type Product,
} from "@/content/products";

/**
 * The collection card. Shared by the home page and the shop so the two cannot
 * drift apart. The whole card is the link; the "Read more" text is styled as
 * one but is not a nested anchor.
 */
export default function ProductCard({
  product,
  headingAs: Heading = "h3",
}: {
  product: Product;
  headingAs?: "h2" | "h3";
}) {
  const from = fromPrice(product);
  const swatch = PRODUCT_LIQUOR_SWATCH[product.slug];
  const borderClass =
    product.accent === "cream" ? "border-tb-gold/65" : "border-tb-gold/40";

  return (
    <Link
      href={`/tea/${product.slug}`}
      // The stronger gold hairline on cream keeps all three cards reading as
      // distinct surfaces alongside lavender and rose.
      className={`tb-card tb-card-lift group flex h-full flex-col rounded-[2px] border ${borderClass} px-5 py-5 text-center md:px-6 md:py-7`}
      style={{
        ["--tb-card-rest" as string]: accentMix(product.accent, 30),
        ["--tb-card-hover" as string]: accentMix(product.accent, 50),
      }}
    >
      {swatch ? (
        <span className="inline-flex items-center gap-2 self-center rounded-full border border-tb-gold/45 bg-tb-paper/85 px-3 py-1">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full border border-tb-ink/15"
            style={{ backgroundColor: swatch.hex }}
          />
          <span className="smallcaps text-micro tracking-[0.14em] text-tb-ink/80">
            {swatch.label}
          </span>
        </span>
      ) : null}

      <Specimen
        kind="glyph"
        name={PRODUCT_GLYPH[product.slug] ?? "chamomile"}
        className="mx-auto mt-3.5 h-12 w-12 text-tb-ink"
      />

      <Heading className="mt-3.5 font-display text-xl font-medium text-tb-maroon">
        {product.name}
      </Heading>

      <p className="mt-2 text-note text-tb-ink/80">{product.tagline}</p>

      <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 border-t border-tb-gold/35 pt-3 text-micro text-tb-ink/75 tabular-nums">
        {swatch ? <span className="smallcaps tracking-[0.12em]">{swatch.steepShort}</span> : null}
        {swatch && from ? <span aria-hidden="true">·</span> : null}
        {from ? (
          <span className="smallcaps tracking-[0.14em] text-tb-ink">
            From {from}
          </span>
        ) : null}
      </div>

      {/* self-center + w-fit keeps the hover underline hugging the label. */}
      <span className="tb-link mt-auto w-fit self-center pt-3.5 text-base text-tb-maroon">
        Read more
      </span>
    </Link>
  );
}
