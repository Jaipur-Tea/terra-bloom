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
        <ScrollProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </ScrollProvider>
      </body>
    </html>
  );
}
