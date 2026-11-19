"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { accentMix } from "@/lib/accent";
import {
  formatPrice,
  whatsappOrderHref,
  type Product,
} from "@/content/products";

/**
 * Size selector and primary WhatsApp order call to action.
 *
 * The selector is a real radio group: <button> elements with `role="radio"`,
 * roving tabindex, and arrow-key selection.
 */
export default function OrderSection({ product }: { product: Product }) {
  const reduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState(product.sizes[0].id);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const selectedIndex = product.sizes.findIndex((s) => s.id === selectedId);
  const size = product.sizes[selectedIndex] ?? product.sizes[0];

  const move = (next: number) => {
    const index = (next + product.sizes.length) % product.sizes.length;
    setSelectedId(product.sizes[index].id);
    buttons.current[index]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        move(selectedIndex + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        move(selectedIndex - 1);
        break;
      case "Home":
        event.preventDefault();
        move(0);
        break;
      case "End":
        event.preventDefault();
        move(product.sizes.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <section
      id="order"
      className="py-8 lg:py-10"
      style={{ backgroundColor: accentMix(product.accent, 40) }}
    >
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-12">
          <div>
            <h2 className="max-w-[16ch] font-display text-2xl font-light text-tb-maroon">
              {product.name}
            </h2>

            <div
              role="radiogroup"
              aria-label="Size"
              onKeyDown={onKeyDown}
              className="mt-5 flex gap-4"
            >
              {product.sizes.map((option, i) => {
                const checked = option.id === selectedId;
                return (
                  <button
                    key={option.id}
                    ref={(node) => {
                      buttons.current[i] = node;
                    }}
                    type="button"
                    role="radio"
                    aria-checked={checked}
                    tabIndex={checked ? 0 : -1}
                    onClick={() => setSelectedId(option.id)}
                    className={[
                      "rounded-full border px-7 py-3 text-base transition-[background-color,color,border-color] duration-[180ms] ease-tb",
                      checked
                        ? "border-tb-maroon bg-tb-maroon text-tb-paper"
                        : "border-tb-gold bg-tb-paper/60 text-tb-ink",
                    ].join(" ")}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            {/* Height is fixed so the fade cannot shift anything below it. */}
            <div className="relative mt-4 h-[3rem]" aria-live="polite">
              <p
                key={size.id}
                className={[
                  "absolute inset-0 font-display text-3xl font-medium text-tb-maroon tabular-nums",
                  reduced ? "" : "tb-price-in",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <span className="sr-only">Price for {size.label}: </span>
                {formatPrice(size.price)}
              </p>
            </div>
          </div>

          <div className="mt-4 lg:mt-0 lg:text-right">
            <a
              href={whatsappOrderHref(product, size)}
              target="_blank"
              rel="noopener noreferrer"
              className="tb-cta inline-block w-full rounded-[2px] px-10 py-[1.125rem] text-center font-body text-base font-medium min-[480px]:w-auto"
            >
              Order on WhatsApp
            </a>

            <p className="mt-3 text-fine text-tb-ink/70">
              Opens WhatsApp with your order ready to send.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
