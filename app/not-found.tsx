import type { Metadata } from "next";
import Link from "next/link";
import Specimen from "@/components/botanical/Specimen";

export const metadata: Metadata = {
  title: "Page not found — Terra Bloom",
};

/**
 * Rendered for any unknown address, and for `notFound()` from a tea page with
 * an unknown slug. Deliberately static — no Reveal, no motion — so it reads the
 * same with or without JavaScript. It also replaces Next's default 404, whose
 * own stylesheet turned the page black under `prefers-color-scheme: dark`.
 */
export default function NotFound() {
  return (
    <section className="tb-section bg-tb-paper">
      <div className="mx-auto max-w-[76rem] px-6 text-center md:px-10">
        <Specimen
          kind="object"
          name="divider-sprig"
          className="mx-auto h-8 w-full max-w-[26rem] text-tb-gold"
        />

        <p className="smallcaps mt-16 text-xs tracking-[0.16em] text-tb-ink/70">
          404
        </p>
        <h1 className="mt-6 font-display text-2xl font-light text-tb-maroon md:text-3xl">
          This page could not be found
        </h1>
        <p className="measure mx-auto mt-6 text-lg text-tb-ink/80">
          The address may be mistyped, or the page may have moved.
        </p>

        <ul className="mt-12 flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-10">
          <li>
            <Link href="/shop" className="tb-link text-base text-tb-maroon">
              See the collection
            </Link>
          </li>
          <li>
            <Link href="/" className="tb-link text-base text-tb-maroon">
              Back to the home page
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
