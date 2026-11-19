import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import ProductCard from "@/components/product/ProductCard";
import Reveal from "@/components/motion/Reveal";
import { products } from "@/content/products";

export const metadata: Metadata = {
  title: "Shop — Terra Bloom",
  description:
    "Three caffeine-free herbal infusions. Whole dried flowers, loose in the pouch.",
  alternates: { canonical: "/shop" },
  openGraph: {
    title: "Shop — Terra Bloom",
    description:
      "Three caffeine-free herbal infusions. Whole dried flowers, loose in the pouch.",
    url: "/shop",
  },
};

/** The simplest page on the site. Three products need no filters, no sorting
 *  and no categories — the cards are the page. */
export default function ShopPage() {
  return (
    <section className="tb-section bg-tb-paper">
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <PageHeader
          title="The collection"
          intro="Three teas, and that is the whole range. Whole flowers in every pouch, loose, with no bag between them and the water."
        />

        <Reveal
          as="ul"
          itemAs="li"
          stagger={80}
          className="mt-20 grid items-stretch gap-8 md:grid-cols-3"
        >
          {products.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              headingAs="h2"
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
