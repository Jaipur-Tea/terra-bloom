import Reveal from "@/components/motion/Reveal";

/**
 * A single sentence set large, offset left, between the introduction and the
 * tasting notes.
 *
 * Deliberately not part of the template. It exists for Sleeping Beauty, whose
 * composition section omits itself while its ingredient list is PENDING — the
 * page would otherwise run introduction straight into tasting notes with a
 * visible gap where its largest section belongs.
 */
export default function PullQuote({ text }: { text: string }) {
  return (
    <section className="tb-section bg-tb-paper pt-0!">
      <div className="tb-offset">
        <Reveal>
          <blockquote className="measure font-display text-xl leading-[1.3] font-light text-tb-maroon italic md:text-2xl">
            {text}
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
