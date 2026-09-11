import CupMark from "@/components/brand/CupMark";
import Reveal from "@/components/motion/Reveal";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/content/products";

/**
 * An honest invitation, not a grid.
 *
 * There is no Instagram API access and no images, so there is nothing to show.
 * A placeholder grid would be a picture of content that does not exist. If a
 * real feed is wired up later it replaces this block entirely.
 */
export default function InstagramInvite() {
  return (
    <section className="tb-section bg-tb-paper">
      <Reveal>
        <div className="flex flex-col items-center px-6 text-center">
          <CupMark className="h-10 w-10 text-tb-ink" strokeWidth={4} />

          <p className="mt-8 font-display text-xl font-light text-tb-ink italic">
            More from the boutique
          </p>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="tb-link mt-6 text-base text-tb-maroon"
          >
            {INSTAGRAM_HANDLE}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
