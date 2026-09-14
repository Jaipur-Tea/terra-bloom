import type { Metadata } from "next";
import { Cormorant_Garamond, Lora } from "next/font/google";
import ScrollProvider from "@/components/motion/ScrollProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "500"],
  // Italic is loaded for exactly one thing: the single sensory line in each
  // product hero. It is the only italic on the site.
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  // Italic for the covered-cup note on the brew card.
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

/**
 * Only browsers with JavaScript disabled apply this. The server renders
 * entrance animations and the colour-shift captions in their starting state —
 * hidden — and without JavaScript nothing ever moves them on. `!important` is
 * what lets a stylesheet beat those inline styles.
 */
const NO_SCRIPT_CSS =
  "[data-tb-reveal],[data-tb-lemon]{opacity:1!important;transform:none!important}" +
  "[data-tb-captions]{height:auto!important}" +
  "[data-tb-caption]{position:static!important;opacity:1!important}" +
  "[data-tb-caption]+[data-tb-caption]{margin-top:1rem}";

export const metadata: Metadata = {
  title: "Terra Bloom",
  description: "Small-batch herbal infusions from Jaipur.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${lora.variable}`}>
      <body>
        <noscript>
          <style>{NO_SCRIPT_CSS}</style>
        </noscript>
        <ScrollProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </ScrollProvider>
      </body>
    </html>
  );
}
