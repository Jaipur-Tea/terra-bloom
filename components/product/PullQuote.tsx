import Reveal from "@/components/motion/Reveal";

/**
 * A single sentence set large, offset left, between the introduction and the
 * tasting notes.
 */
export default function PullQuote({ text }: { text: string }) {
  return (
    <section className="bg-tb-paper pt-2 pb-10 lg:pb-14">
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
