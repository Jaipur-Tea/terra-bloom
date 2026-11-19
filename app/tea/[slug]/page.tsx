import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Specimen from "@/components/botanical/Specimen";
import AccentWash from "@/components/motion/AccentWash";
import TeaHero from "@/components/product/TeaHero";
import Introduction from "@/components/product/Introduction";
import Composition from "@/components/product/Composition";
import ColourShift from "@/components/product/ColourShift";
import TastingNotes from "@/components/product/TastingNotes";
import BrewCard from "@/components/product/BrewCard";
import OrderSection from "@/components/product/OrderSection";
import SiblingTeas from "@/components/product/SiblingTeas";
import PullQuote from "@/components/product/PullQuote";
import StickyOrderBar from "@/components/product/StickyOrderBar";
import { accentVar, getProduct, otherProducts, products } from "@/content/products";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/** The specimen that stands for each product in its hero. */
const HERO_SPECIMEN: Record<string, string> = {
  "butterfly-pea": "butterfly-pea",
  "premium-chamomile": "chamomile",
  "sleeping-beauty": "rose",
};

/** Cream sits so close to paper that the page loses its structure at 8%. */
const HERO_ART_OPACITY: Record<string, number> = {
  "premium-chamomile": 0.12,
};

/**
 * Premium Chamomile's accent is within a few percent of paper, so a page built
 * to the default settings reads as undifferentiated beige. Gold carries the
 * structure instead: a wider hero rule, and a tasting-notes band tinted harder
 * and fenced top and bottom so it registers as a band at all.
 */
const CREAM_COMPENSATION = {
  goldEmphasis: true,
  tastingTint: 40,
  tastingHairlines: true,
} as const;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  // Unknown slug: hand over to app/not-found.tsx, title included.
  if (!product) notFound();

  return {
    title: `${product.name} — Terra Bloom`,
    description: product.tagline,
    alternates: { canonical: `/tea/${product.slug}` },
    openGraph: {
      title: `${product.name} — Terra Bloom`,
      description: product.tagline,
      url: `/tea/${product.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} — Terra Bloom`,
      description: product.tagline,
    },
  };
}

export default async function TeaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const specimen = HERO_SPECIMEN[product.slug] ?? "chamomile";
  const cream = product.accent === "cream";
  const validSizes = product.sizes.filter(
    (s) => typeof s.price === "number" && Number.isFinite(s.price) && s.price > 0,
  );
  const productJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.tagline,
    brand: { "@type": "Brand", name: SITE_NAME },
    url: `${SITE_URL}/tea/${product.slug}`,
    ...(validSizes.length > 0
      ? {
          offers: validSizes.map((s) => ({
            "@type": "Offer",
            name: s.label,
            price: s.price,
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tea/${product.slug}`,
          })),
        }
      : {}),
  }).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: productJsonLd }}
      />
      <AccentWash color={accentVar[product.accent]} />

      <TeaHero
        product={product}
        specimen={specimen}
        illustrationOpacity={HERO_ART_OPACITY[product.slug]}
        goldEmphasis={cream && CREAM_COMPENSATION.goldEmphasis}
      />

      <Introduction paragraphs={product.intro} />

      {product.pullQuote ? <PullQuote text={product.pullQuote} /> : null}

      <Composition product={product} />

      {/* The colour shift belongs to this one product. Repeating the pattern on
          the others would flatten it. */}
      {product.slug === "butterfly-pea" ? (
        <ColourShift
          glass={
            <Specimen
              kind="object"
              name="glass"
              className="h-full w-full"
              strokeWidth={3}
            />
          }
          lemon={
            <Specimen kind="object" name="lemon-wedge" className="h-full w-auto" />
          }
        />
      ) : null}

      <TastingNotes
        product={product}
        tint={cream ? CREAM_COMPENSATION.tastingTint : undefined}
        hairlines={cream && CREAM_COMPENSATION.tastingHairlines}
      />

      <BrewCard product={product} />

      <OrderSection product={product} />

      <SiblingTeas siblings={otherProducts(product.slug)} />

      <StickyOrderBar product={product} />
    </>
  );
}
