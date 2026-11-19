import type { Metadata } from "next";
import HomeHero from "@/components/sections/HomeHero";
import Pillars from "@/components/sections/Pillars";
import Collection from "@/components/sections/Collection";
import Ritual from "@/components/sections/Ritual";
import WholeFlowers from "@/components/sections/WholeFlowers";
import InstagramInvite from "@/components/sections/InstagramInvite";

export const metadata: Metadata = {
  title: "Terra Bloom — Botanical teas and herbal infusions, Jaipur",
  description:
    "Whole dried flowers, loose in the pouch. Three caffeine-free herbal infusions from a small boutique in Jaipur.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Terra Bloom — Botanical teas and herbal infusions, Jaipur",
    description:
      "Whole dried flowers, loose in the pouch. Three caffeine-free herbal infusions from a small boutique in Jaipur.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Pillars />
      <Collection />
      <Ritual />
      <WholeFlowers />
      <InstagramInvite />
    </>
  );
}
