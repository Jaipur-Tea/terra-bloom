"use client";

import { useEffect } from "react";
import Link from "next/link";
import Filigree from "@/components/brand/Filigree";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="tb-section bg-tb-paper">
      <div className="mx-auto max-w-[76rem] px-6 text-center md:px-10">
        <Filigree className="mx-auto h-6 w-full max-w-[26rem] text-tb-gold" />

        <p className="smallcaps mt-16 text-xs tracking-[0.16em] text-tb-ink/70">
          Unexpected error
        </p>
        <h1 className="mt-6 font-display text-2xl font-light text-tb-maroon md:text-3xl">
          Something went wrong
        </h1>
        <p className="measure mx-auto mt-6 text-lg text-tb-ink/80">
          This page ran into an unexpected problem. You can try loading it
          again, or return home.
        </p>

        <div className="mt-12 flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-10">
          <button
            type="button"
            onClick={() => reset()}
            className="tb-cta rounded-[2px] px-8 py-3 font-body text-base font-medium"
          >
            Try again
          </button>
          <Link href="/" className="tb-link text-base text-tb-maroon">
            Back to the home page
          </Link>
        </div>
      </div>
    </section>
  );
}
