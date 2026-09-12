import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import Reveal from "@/components/motion/Reveal";
import {
  BUSINESS_ADDRESS_LINES,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_NUMBERS,
  whatsappHref,
} from "@/content/products";

export const metadata: Metadata = {
  title: "Contact — Terra Bloom",
  description:
    "Reach Terra Bloom on WhatsApp or Instagram. A 32, Bhan Nagar, Queen's Road, Jaipur 302021.",
};

/**
 * No form. There is no backend and no email service, so a form would either
 * fail silently or be a lie about where the message goes.
 *
 * Opening hours are deliberately absent — see the session summary. Inventing
 * them would send someone to a closed door.
 */
export default function ContactPage() {
  return (
    <section className="tb-section bg-tb-paper">
      <div className="mx-auto max-w-[76rem] px-6 md:px-10">
        <PageHeader
          title="Contact"
          intro="Orders and questions both go through WhatsApp. A message is the fastest way to reach us."
        />

        <div className="mt-20 grid gap-16 md:grid-cols-2 md:gap-12">
          <Reveal>
            <div>
              <h2 className="smallcaps text-xs tracking-[0.16em] text-tb-maroon">
                WhatsApp
              </h2>
              <ul className="mt-6 space-y-4">
                {WHATSAPP_NUMBERS.map((number) => (
                  <li key={number.digits}>
                    <a
                      href={whatsappHref(number.digits)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tb-link font-display text-xl font-light text-tb-ink"
                    >
                      {number.display}
                    </a>
                  </li>
                ))}
              </ul>

              <h2 className="smallcaps mt-16 text-xs tracking-[0.16em] text-tb-maroon">
                Instagram
              </h2>
              <p className="mt-6">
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
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
