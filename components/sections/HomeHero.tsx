"use client";

import { useState } from "react";
import Link from "next/link";
import CupMark from "@/components/brand/CupMark";
import SplitLines from "@/components/motion/SplitLines";
import ScrollCue from "@/components/product/ScrollCue";

const CUP_SESSION_KEY = "cup-home";
const CUP_DRAW_MS = 1400;

/** Seconds. The wordmark starts 200ms after the cup finishes drawing — unless
 *  the cup has already been drawn this session, in which case there is nothing
 *  to wait for. */
const DELAY_FIRST_VISIT = (CUP_DRAW_MS + 200) / 1000;
const DELAY_RETURNING = 0.2;

const WORDMARK_CLASS =
  "font-display text-2xl font-light tracking-[0.18em] text-tb-maroon uppercase md:text-3xl lg:text-4xl";

/**
 * The title page. The one place on the site where centred composition is
 * correct — every other page is asymmetric and editorial.
 */
export default function HomeHero() {
  // Read once, during the first render, so a returning visitor is not made to
  // wait 1.6s for a draw that has already happened.
  //
  // A lazy initialiser rather than an effect: it runs before any effect, which
  // matters because the cup's own layout effect is what writes this key — read
  // it any later and every visit looks like a return visit. Both branches of
  // the delay render the same <h1>, so the server's value cannot mismatch.
  const [delay] = useState(() => {
    if (typeof window === "undefined") return DELAY_FIRST_VISIT;
    try {
      return window.sessionStorage.getItem(CUP_SESSION_KEY) !== null
        ? DELAY_RETURNING
        : DELAY_FIRST_VISIT;
    } catch {
      // Blocked storage: treat as a first visit and draw.
      return DELAY_FIRST_VISIT;
    }
  });

  return (
    <section className="tb-home-hero relative flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <CupMark
        className="h-[120px] w-[120px] text-tb-maroon"
        draw
        sessionKey={CUP_SESSION_KEY}
        duration={CUP_DRAW_MS}
        strokeWidth={3}
      />

      <div className="mt-10">
        <SplitLines text="Terra Bloom" delay={delay} className={WORDMARK_CLASS} />
      </div>

      <div className="mt-8 h-px w-20 bg-tb-gold" />

      <p className="smallcaps mt-8 text-xs tracking-[0.16em] text-tb-ink/70">
        Botanical teas and herbal infusions
      </p>

      <p className="mt-16 max-w-[30ch] font-display text-xl font-light text-tb-ink italic">
        Flowers dried whole, and steeped that way.
      </p>

      <Link
        href="/shop"
        className="tb-link mt-12 text-base text-tb-maroon"
      >
        See the collection
      </Link>

      <ScrollCue />
    </section>
  );
}
