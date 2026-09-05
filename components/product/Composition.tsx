import Specimen from "@/components/botanical/Specimen";
import Reveal from "@/components/motion/Reveal";
import BotanicalPlate from "./BotanicalPlate";
import { ingredientList, type Product } from "@/content/products";

/**
 * The botanical plate section.
 *
 * A single-ingredient product gets one large annotated specimen. A blend gets a
 * row of smaller plates. When the ingredient list is PENDING this renders
 * nothing at all — no heading, no placeholder, no empty state. The page has to
 * read as complete without it.
 */

/** Which drawing stands for each ingredient string, and how it is described.
 *  Keyed on the canonical ingredient text from content/products.ts. */
export const INGREDIENT_ART: Record<
  string,
  { specimen: string; name: string; note: string }
> = {
  "Whole dried chamomile flower heads": {
    specimen: "chamomile",
    name: "Chamomile",
    note: "Sweet, apple-like, faintly honeyed.",
  },
  "Dried butterfly pea flowers (Clitoria ternatea)": {
    specimen: "butterfly-pea",
    name: "Butterfly pea",
    note: "Clean and faintly woody. Its work here is colour.",
  },
};

export default function Composition({ product }: { product: Product }) {
  const ingredients = ingredientList(product);
  if (!ingredients) return null;

  const single = ingredients.length === 1;
  const first = INGREDIENT_ART[ingredients[0]];

  return (
    <section className="tb-section bg-tb-paper">
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <Reveal>
          <h2 className="smallcaps text-xs tracking-[0.16em] text-tb-ink/70">
            Composition
          </h2>
        </Reveal>

        {single && first ? (
          <div className="mt-16">
            <BotanicalPlate specimen={first.specimen} />
            <p className="measure mx-auto mt-16 text-center text-base text-tb-ink/80">
              {ingredients[0]}. Nothing else in the pouch.
            </p>
          </div>
        ) : (
          <ul className="mt-16 grid gap-16 md:grid-cols-3">
            {ingredients.map((ingredient) => {
              const art = INGREDIENT_ART[ingredient];
              return (
                <li key={ingredient} className="text-center">
                  <Specimen
                    name={art?.specimen ?? "chamomile"}
                    className="mx-auto h-56 w-56 text-tb-ink"
                    draw
                    startOnView
                  />
                  <h3 className="mt-6 font-display text-lg font-medium text-tb-maroon">
                    {art?.name ?? ingredient}
                  </h3>
                  {art ? (
                    <p className="mt-2 text-base text-tb-ink/80">{art.note}</p>
                  ) : null}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
