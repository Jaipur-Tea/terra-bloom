/**
 * Checkpoint 2 — the layout shell on an otherwise empty page, plus one live
 * example of each motion primitive so they can be inspected in the browser.
 * Deleted in Stage 4 once the real pages exist.
 */
import type { Metadata } from "next";
import Link from "next/link";
import CupMark from "@/components/brand/CupMark";
import Rule from "@/components/brand/Rule";
import Reveal from "@/components/motion/Reveal";
import AccentWash from "@/components/motion/AccentWash";
import { accentVar } from "@/content/products";

export const metadata: Metadata = {
  title: "Shell preview — Terra Bloom",
};

export default function ShellPreviewPage() {
  return (
    <>
      <AccentWash color={accentVar.lavender} />

      {/* Hero: the header sits transparent over this. */}
      <section
        className="flex min-h-svh flex-col items-center justify-center px-6 text-center"
        style={{ backgroundColor: accentVar.lavender }}
      >
        <CupMark
          className="h-32 w-32 text-tb-ink"
          draw
          sessionKey="tb-cup-drawn"
          title="Terra Bloom"
        />
        <h1 className="mt-8 text-3xl">Shell preview</h1>
        <p className="mt-4 text-lg text-tb-ink">
          Scroll past eighty pixels and the header takes on paper and a gold
          hairline.
        </p>
      </section>

      <div className="mx-auto max-w-[72rem] px-6 py-24 md:px-10">
        <h2 className="text-xl">Reveal, single</h2>
        <Rule className="mt-4 mb-8" />
        <Reveal>
          <p className="measure text-base">
            One element, fading up twenty pixels over 240ms on a
            cubic-bezier(0.22, 1, 0.36, 1) curve. Under reduced motion this
            paragraph is simply here, at full opacity, with no observer
            attached.
          </p>
        </Reveal>

        <h2 className="mt-24 text-xl">Reveal, staggered at 60ms</h2>
        <Rule className="mt-4 mb-8" />
        <Reveal as="ul" itemAs="li" stagger={60} className="grid gap-4 sm:grid-cols-3">
          <div className="border border-tb-gold/50 p-6">
            <p className="smallcaps text-xs text-tb-maroon">One</p>
            <p className="mt-2 text-base">Whole flower heads.</p>
          </div>
          <div className="border border-tb-gold/50 p-6">
            <p className="smallcaps text-xs text-tb-maroon">Two</p>
            <p className="mt-2 text-base">No dust, no stems.</p>
          </div>
          <div className="border border-tb-gold/50 p-6">
            <p className="smallcaps text-xs text-tb-maroon">Three</p>
            <p className="mt-2 text-base">Naturally caffeine-free.</p>
          </div>
        </Reveal>

        <h2 className="mt-24 text-xl">DrawSVG</h2>
        <Rule className="mt-4 mb-8" />
        <p className="measure mb-8 text-base">
          The mark in the hero draws once per browser session under the key{" "}
          <code className="text-xs">tb-cup-drawn</code>. This one replays on
          every mount so the animation can be watched.
        </p>
        <CupMark className="h-40 w-40 text-tb-ink" draw />

        <h2 className="mt-24 text-xl">AccentWash</h2>
        <Rule className="mt-4 mb-8" />
        <p className="measure mb-6 text-base">
          Navigating between these two pages sweeps the incoming accent across
          the viewport. Nothing happens below 768px, under reduced motion, or on
          a first load.
        </p>
        <Link href="/" className="tb-link text-lg text-tb-maroon">
          Back to the foundation page
        </Link>
      </div>
    </>
  );
}
