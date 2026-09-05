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
import { accentVar, getProduct, otherProducts, products } from "@/content/products";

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
  if (!product) return {};

  return {
    title: `${product.name} — Terra Bloom`,
    description: product.tagline,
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

  return (
    <>
      <AccentWash color={accentVar[product.accent]} />

      <TeaHero
        product={product}
        specimen={specimen}
        illustrationOpacity={HERO_ART_OPACITY[product.slug]}
      />

      <Introduction paragraphs={product.intro} />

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

      <TastingNotes product={product} />

      <BrewCard product={product} />

      <OrderSection product={product} />

      <SiblingTeas siblings={otherProducts(product.slug)} />
    </>
  );
}
