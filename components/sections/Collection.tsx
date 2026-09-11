import Specimen from "@/components/botanical/Specimen";
import Reveal from "@/components/motion/Reveal";
import ProductCard from "@/components/product/ProductCard";
import { products } from "@/content/products";

export default function Collection() {
  return (
    <section className="tb-section bg-tb-paper" aria-labelledby="collection">
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <Specimen
          kind="object"
          name="divider-sprig"
          className="mx-auto h-8 w-full max-w-[26rem] text-tb-gold"
        />

        <Reveal>
          <h2
            id="collection"
            className="mt-16 text-center font-display text-2xl font-light text-tb-maroon"
          >
            Three teas
          </h2>
        </Reveal>

        <Reveal
          as="ul"
          itemAs="li"
          stagger={80}
          className="mt-16 grid items-stretch gap-8 md:grid-cols-3"
        >
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
