import type { Metadata } from "next";
import CopyButton from "@/components/contact/CopyButton";
import PageHeader from "@/components/layout/PageHeader";
import Reveal from "@/components/motion/Reveal";
import {
  BUSINESS_ADDRESS_LINES,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_NUMBERS,
  WHATSAPP_PRIMARY,
  whatsappHref,
} from "@/content/products";

export const metadata: Metadata = {
  title: "Contact — Terra Bloom",
  description:
    "Reach Terra Bloom on WhatsApp or Instagram. A 32, Bhan Nagar, Queen's Road, Jaipur 302021.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — Terra Bloom",
    description:
      "Reach Terra Bloom on WhatsApp or Instagram. A 32, Bhan Nagar, Queen's Road, Jaipur 302021.",
    url: "/contact",
  },
};

const QUICK_ENQUIRIES = [
  {
    title: "Place an order",
    description:
      "Ask about available pouches, weights, or delivery from our Jaipur studio.",
    message:
      "Hi Terra Bloom, I'd like to place an order and check current availability.",
  },
  {
    title: "Gifting & events",
    description:
      "Enquire about wedding favours, seasonal boxes, or small-batch event orders.",
    message:
      "Hi Terra Bloom, I'd like to enquire about gifting and event orders.",
  },
  {
    title: "Wholesale & cafés",
    description:
      "Discuss loose-pouch floral supply for cafés, restaurants, or boutique shelves.",
    message:
      "Hi Terra Bloom, I'd like to enquire about wholesale supply for a café or boutique.",
  },
] as const;

/**
 * No form. There is no backend and no email service, so a form would either
 * fail silently or be a lie about where the message goes.
 *
 * Opening hours are deliberately absent — inventing them would send someone to
 * a closed door.
 */
export default function ContactPage() {
  const fullAddress = BUSINESS_ADDRESS_LINES.join(", ");

  return (
    <section className="bg-tb-paper pt-28 pb-14 lg:pt-32 lg:pb-20">
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <PageHeader
          title="Contact"
          intro="Orders and questions both go through WhatsApp. A message is the fastest way to reach us."
        />

        <div className="mt-14">
          <h2 className="smallcaps text-xs tracking-[0.16em] text-tb-maroon">
            Quick enquiries
          </h2>

          <Reveal
            as="ul"
            itemAs="li"
            stagger={70}
            className="mt-6 grid gap-5 md:grid-cols-3"
          >
            {QUICK_ENQUIRIES.map((intent) => (
              <a
                key={intent.title}
                href={whatsappHref(WHATSAPP_PRIMARY, intent.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="tb-card-lift group flex h-full flex-col rounded-[2px] border border-tb-gold/60 bg-tb-cream/40 p-6 transition-colors duration-[180ms] ease-tb hover:bg-tb-cream-deep/45"
              >
                <h3 className="font-display text-xl font-medium text-tb-maroon">
                  {intent.title}
                </h3>
                <p className="mt-2.5 text-note text-tb-ink/80">
                  {intent.description}
                </p>
                <span className="tb-link mt-auto w-fit pt-5 text-base text-tb-maroon">
                  Message on WhatsApp
                </span>
              </a>
            ))}
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 border-t border-tb-gold/50 pt-12 md:grid-cols-2">
          <Reveal>
            <div>
              <h2 className="smallcaps text-xs tracking-[0.16em] text-tb-maroon">
                WhatsApp
              </h2>
              <ul className="mt-6 space-y-4">
                {WHATSAPP_NUMBERS.map((number, i) => (
                  <li key={number.digits} className="flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappHref(number.digits)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tb-link font-display text-xl font-light text-tb-ink tabular-nums"
                    >
                      {number.display}
                    </a>
                    {i === 0 ? (
                      <CopyButton
                        value={number.display}
                        label="Copy WhatsApp number"
                      />
                    ) : null}
                  </li>
                ))}
              </ul>

              <h2 className="smallcaps mt-12 text-xs tracking-[0.16em] text-tb-maroon">
                Instagram
              </h2>
              <p className="mt-5">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tb-link font-display text-xl font-light text-tb-ink"
                >
                  {INSTAGRAM_HANDLE}
                </a>
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div>
              <h2 className="smallcaps text-xs tracking-[0.16em] text-tb-maroon">
                Address
              </h2>
              <address className="mt-6 font-display text-xl leading-[1.5] font-light text-tb-ink not-italic">
                {BUSINESS_ADDRESS_LINES.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <div className="mt-4">
                <CopyButton value={fullAddress} label="Copy address" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
