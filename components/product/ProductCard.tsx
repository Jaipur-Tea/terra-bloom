import Link from "next/link";
import Specimen from "@/components/botanical/Specimen";
import { accentMix } from "@/lib/accent";
import { fromPrice, type Product } from "@/content/products";

/** Glyph per product, keyed on slug so a missing entry is obvious rather than
 *  silently falling back to the wrong drawing. */
export const PRODUCT_GLYPH: Record<string, string> = {
  "butterfly-pea": "butterfly-pea",
  "premium-chamomile": "chamomile",
  "sleeping-beauty": "sleeping-beauty",
};

/**
 * The collection card. Shared by the home page and the shop so the two cannot
 * drift apart. The whole card is the link; the "Read more" text is styled as
 * one but is not a nested anchor.
 */
export default function ProductCard({ product }: { product: Product }) {
  const from = fromPrice(product);

  return (
    <Link
      href={`/tea/${product.slug}`}
      // The gold hairline is what lets the cream card read as a card at all:
      // at 30% over paper its tint is within a couple of percent of the page,
      // and without an edge the third of three cards looks like a gap.
      className="tb-card tb-card-lift group flex h-full flex-col rounded-[2px] border border-tb-gold/40 px-8 py-12 text-center"
      style={{
        ["--tb-card-rest" as string]: accentMix(product.accent, 30),
        ["--tb-card-hover" as string]: accentMix(product.accent, 50),
      }}
    >
      <Specimen
        kind="glyph"
        name={PRODUCT_GLYPH[product.slug] ?? "chamomile"}
        className="mx-auto h-16 w-16 text-tb-ink"
      />

      <h3 className="mt-8 font-display text-xl font-medium text-tb-maroon">
        {product.name}
      </h3>

      <p className="mt-3 text-note text-tb-ink/80">{product.tagline}</p>

      {from ? (
        <p className="smallcaps mt-6 text-micro tracking-[0.16em] text-tb-ink/70">
          From {from}
        </p>
      ) : null}

      {/* mt-auto keeps this on the baseline whatever the copy above does, so
          the three cards read as one row rather than three heights. */}
      <span className="tb-link mt-auto pt-8 text-base text-tb-maroon">
        Read more
      </span>
    </Link>
  );
}
