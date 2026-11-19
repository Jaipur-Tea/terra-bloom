import Specimen from "@/components/botanical/Specimen";
import Reveal from "@/components/motion/Reveal";

/** Left-offset editorial introduction under a botanical divider. */
export default function Introduction({ paragraphs }: { paragraphs: string[] }) {
  return (
    <section className="bg-tb-paper py-8 lg:py-10">
      <div className="tb-offset">
        <Reveal>
          <div>
            <Specimen
              kind="object"
              name="divider-sprig"
              className="h-6 w-36 text-tb-gold"
            />
            <div className="measure mt-5 space-y-3.5">
              {paragraphs.map((text) => (
                <p
                  key={text}
                  className="text-base leading-[1.7] text-tb-ink lg:text-lg"
                >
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
