import Specimen from "@/components/botanical/Specimen";
import Reveal from "@/components/motion/Reveal";
import ProductCard from "@/components/product/ProductCard";
import { products } from "@/content/products";

export default function Collection() {
  return (
    <section className="bg-tb-paper py-10 lg:py-14" aria-labelledby="collection">
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <Specimen
          kind="object"
          name="divider-sprig"
          className="mx-auto h-7 w-full max-w-[22rem] text-tb-gold"
        />

        <Reveal>
          <h2
            id="collection"
            className="mt-6 text-center font-display text-2xl font-light text-tb-maroon"
          >
            Three teas
          </h2>
        </Reveal>

        <Reveal
          as="ul"
          itemAs="li"
          stagger={80}
          className="mt-7 grid items-stretch gap-4 md:grid-cols-3 md:gap-6"
        >
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
