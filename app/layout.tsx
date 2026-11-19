import type { Metadata } from "next";
import { Cormorant_Garamond, Lora } from "next/font/google";
import ScrollProvider from "@/components/motion/ScrollProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  BUSINESS_ADDRESS_LINES,
  INSTAGRAM_URL,
  WHATSAPP_PRIMARY,
} from "@/content/products";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "500"],
  // Italic is loaded for sensory taglines, pull quotes, and editorial notes.
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500"],
  // Italic for the covered-cup note on the brew card.
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

/**
 * Only browsers with JavaScript disabled apply this. The colour-shift lemon
 * wedge and crossfading captions rely on JS scroll custom properties; without
 * JS, this renders all three captions stacked cleanly.
 */
const NO_SCRIPT_CSS =
  "[data-tb-lemon]{opacity:1!important;transform:none!important}" +
  "[data-tb-captions]{height:auto!important}" +
  "[data-tb-caption]{position:static!important;opacity:1!important}" +
  "[data-tb-caption]+[data-tb-caption]{margin-top:1rem}";

const ORGANIZATION_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  telephone: `+${WHATSAPP_PRIMARY}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${BUSINESS_ADDRESS_LINES[0]}, ${BUSINESS_ADDRESS_LINES[1]}`,
    addressLocality: "Jaipur",
    addressRegion: "RJ",
    postalCode: "302021",
    addressCountry: "IN",
  },
  sameAs: [INSTAGRAM_URL],
}).replace(/</g, "\\u003c");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  openGraph: {
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${lora.variable}`}
    >
      <body>
        <noscript>
          <style>{NO_SCRIPT_CSS}</style>
        </noscript>
        <svg aria-hidden="true" focusable="false" className="tb-grain">
          <filter id="tb-paper-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#tb-paper-grain)" />
        </svg>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: ORGANIZATION_JSON_LD }}
        />
        <ScrollProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </ScrollProvider>
      </body>
    </html>
  );
}
