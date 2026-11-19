import type { Metadata } from "next";
import PolicyGap from "@/components/layout/PolicyGap";

export const metadata: Metadata = {
  title: "Shipping and returns — Terra Bloom",
  description: "Delivery and returns information for Terra Bloom.",
  alternates: { canonical: "/shipping" },
  openGraph: {
    title: "Shipping and returns — Terra Bloom",
    description: "Delivery and returns information for Terra Bloom.",
    url: "/shipping",
  },
};

/**
 * Every section on this page is a binding commitment about money, time or
 * goods, and the project holds none of that information. So this page is
 * almost entirely gaps, and that is the correct state for it to ship in
 * rather than a page of invented windows and periods.
 */
export default function ShippingPage() {
  return (
    <>
      <h1 className="font-display text-2xl font-light text-tb-maroon md:text-3xl">
        Shipping and returns
      </h1>

      <p className="mt-8 text-lg leading-[1.8] text-tb-ink">
        Orders are arranged over WhatsApp. Delivery is agreed in that
        conversation, and the terms below apply to it.
      </p>

      <h2 className="mt-16 font-display text-xl font-medium text-tb-maroon">
        Where we deliver
      </h2>
      <PolicyGap>
        The areas delivered to — whether that is Jaipur only, elsewhere in
        Rajasthan, all of India, or international — and anywhere excluded.
      </PolicyGap>

      <h2 className="mt-16 font-display text-xl font-medium text-tb-maroon">
        How long it takes
      </h2>
      <PolicyGap>
        Expected delivery times for each area delivered to, and how those are
        counted (from order, from payment, working days or calendar days).
      </PolicyGap>

      <h2 className="mt-16 font-display text-xl font-medium text-tb-maroon">
        Delivery charges
      </h2>
      <PolicyGap>
        What delivery costs, how it is calculated, and whether there is an
        order value above which it is free.
      </PolicyGap>

      <h2 className="mt-16 font-display text-xl font-medium text-tb-maroon">
        If something arrives damaged or wrong
      </h2>
      <PolicyGap>
        How soon a customer must report it, what evidence is needed, and
        whether the outcome is a replacement, a refund, or the customer&rsquo;s
        choice.
      </PolicyGap>

      <h2 className="mt-16 font-display text-xl font-medium text-tb-maroon">
        Returns
      </h2>
      <PolicyGap>
        Whether returns are accepted at all on a food product, and if so within
        what period and in what condition.
      </PolicyGap>

      <h2 className="mt-16 font-display text-xl font-medium text-tb-maroon">
        Refunds
      </h2>
      <PolicyGap>
        When a refund is given, how it is paid back, and how long it takes to
        reach the customer.
      </PolicyGap>
    </>
  );
}
