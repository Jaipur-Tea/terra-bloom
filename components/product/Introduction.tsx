import Specimen from "@/components/botanical/Specimen";
import Reveal from "@/components/motion/Reveal";

/** One paragraph, offset to the left rather than centred, under a small
 *  botanical divider. One idea per screen. */
export default function Introduction({ paragraphs }: { paragraphs: string[] }) {
  return (
    <section className="tb-section bg-tb-paper">
      <div className="tb-offset">
        <Reveal>
          <div>
            <Specimen
              kind="object"
              name="divider-sprig"
              className="h-6 w-36 text-tb-gold"
            />
            <div className="measure mt-12 space-y-6">
              {paragraphs.map((text) => (
                <p key={text} className="text-lg leading-[1.8] text-tb-ink">
                  {text}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
