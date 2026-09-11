import Link from "next/link";
import CupMark from "@/components/brand/CupMark";
import Filigree from "@/components/brand/Filigree";
import { LEGAL_LINKS } from "./nav-links";
import {
  BUSINESS_ADDRESS_LINES,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_NUMBERS,
  whatsappHref,
} from "@/content/products";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24">
      <Filigree className="mx-auto h-6 w-full max-w-[26rem] text-tb-gold" />

      <div className="mx-auto grid max-w-[76rem] gap-12 px-6 pt-12 pb-16 md:grid-cols-3 md:px-10">
        <div>
          <CupMark className="h-12 w-12 text-tb-ink" />
          <p className="mt-4 text-base text-tb-ink/80">
            Botanical teas and herbal infusions, Jaipur
          </p>
        </div>

        <div>
          <h2 className="smallcaps text-xs text-tb-maroon">Get in touch</h2>
          <ul className="mt-4 space-y-2">
            {WHATSAPP_NUMBERS.map((n) => (
              <li key={n.digits}>
                <a
                  href={whatsappHref(n.digits)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tb-link text-base text-tb-ink"
                >
                  {n.display}
                </a>
              </li>
            ))}
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="tb-link text-base text-tb-ink"
              >
                {INSTAGRAM_HANDLE}
              </a>
            </li>
          </ul>
          <address className="mt-4 text-base text-tb-ink/80 not-italic">
            {BUSINESS_ADDRESS_LINES.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </div>

        <div>
          <h2 className="smallcaps text-xs text-tb-maroon">Legal</h2>
          <ul className="mt-4 space-y-2">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="tb-link text-base text-tb-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-[76rem] px-6 pb-10 md:px-10">
        <p className="smallcaps text-xs text-tb-ink/70">
          © {year} Terra Bloom.
        </p>
      </div>
    </footer>
  );
}
