import type { Metadata } from "next";
import PolicyGap from "@/components/layout/PolicyGap";

export const metadata: Metadata = {
  title: "Terms — Terra Bloom",
  description: "Terms for ordering from Terra Bloom.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms — Terra Bloom",
    description: "Terms for ordering from Terra Bloom.",
    url: "/terms",
  },
};

/**
 * Structure and headings only. Every clause that binds the business to a
 * customer is a marked gap — not a sensible default, not an example, not
 * "typically". A customer who reads an invented term has been told something
 * untrue by the business.
 *
 * The only statements made here are ones that are true of this site as built.
 */
export default function TermsPage() {
  return (
    <>
      <h1 className="font-display text-2xl font-light text-tb-maroon md:text-3xl">
        Terms
      </h1>

      <h2 className="mt-16 font-display text-xl font-medium text-tb-maroon">
        Who you are dealing with
      </h2>
      <PolicyGap>
        The registered legal name of the business, its registered address if it
        differs from the shop address, and any registration or GST number that
        should appear here.
      </PolicyGap>

      <h2 className="mt-16 font-display text-xl font-medium text-tb-maroon">
        Ordering
      </h2>
      <p className="mt-4 text-lg leading-[1.8] text-tb-ink">
        There is no checkout on this website. Selecting a size and pressing
        &ldquo;Order on WhatsApp&rdquo; opens a WhatsApp message with the
        product and size filled in. Nothing is ordered, reserved or charged
        until that conversation happens.
      </p>
      <PolicyGap>
        At what point an order is treated as accepted, and how a customer is
        told it has been.
      </PolicyGap>

      <h2 className="mt-16 font-display text-xl font-medium text-tb-maroon">
        Prices
      </h2>
      <p className="mt-4 text-lg leading-[1.8] text-tb-ink">
        Prices shown on this site are in Indian rupees.
      </p>
      <PolicyGap>
        Whether the prices shown include taxes, and how long a quoted price is
        held for.
      </PolicyGap>

      <h2 className="mt-16 font-display text-xl font-medium text-tb-maroon">
        Payment
      </h2>
      <PolicyGap>
        Which payment methods are accepted and when payment is due.
      </PolicyGap>

      <h2 className="mt-16 font-display text-xl font-medium text-tb-maroon">
        Cancellation
      </h2>
      <PolicyGap>
        Whether an order can be cancelled, up to what point, and what happens
        to any payment already made.
      </PolicyGap>

      <h2 className="mt-16 font-display text-xl font-medium text-tb-maroon">
        Governing law
      </h2>
      <PolicyGap>
        The governing law and the courts that have jurisdiction over any
        dispute.
      </PolicyGap>
    </>
  );
}
