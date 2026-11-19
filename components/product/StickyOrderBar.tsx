"use client";

import { useEffect, useState } from "react";
import {
  formatPrice,
  whatsappOrderHref,
  type Product,
} from "@/content/products";

/**
 * Mobile-only sticky order bar appearing once the visitor scrolls past
 * `#tea-hero` and hiding cleanly when `#order` enters the viewport.
 */
export default function StickyOrderBar({ product }: { product: Product }) {
  const [selectedId, setSelectedId] = useState(product.sizes[0].id);
  const [heroVisible, setHeroVisible] = useState(true);
  const [orderVisible, setOrderVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("tea-hero");
    const order = document.getElementById("order");
    if (!hero || !order || typeof IntersectionObserver === "undefined") return;

    const heroObserver = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0.1 },
    );

    const orderObserver = new IntersectionObserver(
      ([entry]) => setOrderVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );

    heroObserver.observe(hero);
    orderObserver.observe(order);

    return () => {
      heroObserver.disconnect();
      orderObserver.disconnect();
    };
  }, []);

  const visible = !heroVisible && !orderVisible;
  const size = product.sizes.find((s) => s.id === selectedId) ?? product.sizes[0];
  const tabIndex = visible ? 0 : -1;

  return (
    <aside
      aria-label={`Quick order for ${product.shortName}`}
      aria-hidden={!visible}
      className={[
        "fixed inset-x-0 bottom-0 z-[35] border-t border-tb-gold bg-tb-paper/95 px-4 py-3 shadow-[0_-6px_24px_rgba(28,28,26,0.08)] backdrop-blur-[8px] transition-transform duration-[220ms] ease-tb md:hidden",
        visible
          ? "translate-y-0 pointer-events-auto"
          : "translate-y-full pointer-events-none",
      ].join(" ")}
    >
      <div className="mx-auto flex max-w-[34rem] items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-body text-xs font-medium text-tb-maroon">
            {product.shortName}
          </p>
          <div className="mt-1 flex items-center gap-2">
            <div role="radiogroup" aria-label="Quick size" className="flex gap-1.5">
              {product.sizes.map((option) => {
                const checked = option.id === size.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={checked}
                    tabIndex={tabIndex}
                    onClick={() => setSelectedId(option.id)}
                    className={[
                      "rounded-full border px-2.5 py-0.5 text-micro tabular-nums transition-[background-color,color,border-color] duration-[160ms] ease-tb",
                      checked
                        ? "border-tb-maroon bg-tb-maroon text-tb-paper"
                        : "border-tb-gold/70 bg-transparent text-tb-ink",
                    ].join(" ")}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
            <span className="font-body text-fine font-medium text-tb-maroon tabular-nums">
              {formatPrice(size.price)}
            </span>
          </div>
        </div>

        <a
          href={whatsappOrderHref(product, size)}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={tabIndex}
          className="tb-cta shrink-0 rounded-[2px] px-4 py-2.5 font-body text-micro font-medium"
        >
          Order on WhatsApp
        </a>
      </div>
    </aside>
  );
}
