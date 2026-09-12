import Reveal from "@/components/motion/Reveal";

/**
 * The opening of every page that is not the home page or a tea page: a
 * heading and at most one line under it. Quiet and text-led — these pages
 * earn attention with what they say, not with how they arrive.
 */
export default function PageHeader({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <Reveal>
      <div>
        <h1 className="font-display text-2xl font-light text-tb-maroon md:text-3xl">
          {title}
        </h1>
        {intro ? (
          <p className="measure mt-6 text-lg text-tb-ink/80">{intro}</p>
        ) : null}
      </div>
    </Reveal>
  );
}
