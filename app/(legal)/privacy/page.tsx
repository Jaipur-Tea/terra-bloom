import type { Metadata } from "next";
import PolicyGap from "@/components/layout/PolicyGap";

export const metadata: Metadata = {
  title: "Privacy — Terra Bloom",
  description:
    "What this website collects: nothing. A static site with no forms, no accounts, no analytics and no cookies.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy — Terra Bloom",
    description:
      "What this website collects: nothing. A static site with no forms, no accounts, no analytics and no cookies.",
    url: "/privacy",
  },
};

/**
 * Of the three legal pages this is the one that can mostly be completed
 * truthfully, because the site's data behaviour is knowable by reading the
 * code. Every claim below is verifiable against this repository:
 *
 *  - static export, no server-side request handling
 *  - no <form> anywhere
 *  - no accounts, no auth
 *  - no analytics package (forbidden by CLAUDE.md §2)
 *  - fonts self-hosted by next/font, so no runtime request to Google
 *  - no third-party embeds and no raster images at all
 *
 * The one storage claim is the sessionStorage flag the cup animation uses.
 * It is named explicitly rather than glossed over.
 */
export default function PrivacyPage() {
  return (
    <>
      <h1 className="font-display text-2xl font-light text-tb-maroon md:text-3xl">
        Privacy
      </h1>

      <p className="mt-8 text-lg leading-[1.8] text-tb-ink">
        This website does not collect anything about you.
      </p>

      <h2 className="mt-16 font-display text-xl font-medium text-tb-maroon">
        What the site does
      </h2>
      <p className="mt-4 text-lg leading-[1.8] text-tb-ink">
        Every page here is a static page. There are no forms, no accounts, no
        login, no newsletter, and no comments. There is no analytics or tracking
        software of any kind, and no advertising. The typefaces are served from
        this site rather than from a third party, and there are no embedded
        videos, maps, social widgets or tracking pixels. Loading a page here
        does not send a request to anyone but this site.
      </p>

      <h2 className="mt-16 font-display text-xl font-medium text-tb-maroon">
        Cookies
      </h2>
      <p className="mt-4 text-lg leading-[1.8] text-tb-ink">
        This site sets no cookies.
      </p>
      <p className="mt-4 text-lg leading-[1.8] text-tb-ink">
        It does store one value in your browser&rsquo;s session storage: a note
        that the cup illustration has already drawn itself, so that it does not
        replay on every page you open. It contains no information about you, it
        is never sent anywhere, and your browser discards it when you close the
        tab.
      </p>

      <h2 className="mt-16 font-display text-xl font-medium text-tb-maroon">
        Ordering
      </h2>
      <p className="mt-4 text-lg leading-[1.8] text-tb-ink">
        There is no checkout on this site. The order buttons open WhatsApp with
        a message already written. Everything after that happens inside
        WhatsApp, which is operated by Meta and governed by its own terms and
        privacy policy, not by this one. When you message us we can see your
        WhatsApp display name, your phone number, and whatever you choose to
        tell us — the same as any other person you message.
      </p>

      <h2 className="mt-16 font-display text-xl font-medium text-tb-maroon">
        Hosting
      </h2>
      <p className="mt-4 text-lg leading-[1.8] text-tb-ink">
        Like any website, this one is served by a hosting provider that may keep
        its own standard server logs.
      </p>
      <PolicyGap>
        Name the hosting provider, and state whether their server logs retain
        visitor IP addresses and for how long.
      </PolicyGap>

      <h2 className="mt-16 font-display text-xl font-medium text-tb-maroon">
        Questions
      </h2>
      <PolicyGap>
        The postal or email address a customer should use for a privacy
        enquiry, and the name of the person or entity responsible for
        answering it.
      </PolicyGap>
    </>
  );
}
