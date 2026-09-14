import Specimen from "@/components/botanical/Specimen";
import DrawSVG from "@/components/motion/DrawSVG";
import {
  CALLOUTS,
  PLATE_HEIGHT,
  PLATE_VIEWBOX,
  PLATE_WIDTH,
} from "./callouts";

/**
 * A single specimen at plate scale with hairline callouts running out into the
 * margins — a herbarium plate, where the drawing is the subject and the labels
 * are annotation.
 *
 * The specimen draws first; the callout lines follow, staggered 120ms, once the
 * plate has entered the viewport.
 *
 * Below `md` the margins are about 70px wide, and no label fits there at the
 * smallest type step without either wrapping or running off the screen. So on
 * phones the plate uses a numbered key instead, as printed herbarium plates do:
 * each line ends at a numeral, and the labels are listed under the drawing.
 */

const SPECIMEN_DRAW_MS = 1800;

const LABEL = "smallcaps text-micro tracking-[0.16em] text-tb-ink/70";

export default function BotanicalPlate({ specimen }: { specimen: string }) {
  const callouts = CALLOUTS[specimen] ?? [];

  return (
    <>
      <div
        className="relative mx-auto w-full max-w-[46rem]"
        style={{ aspectRatio: `${PLATE_WIDTH} / ${PLATE_HEIGHT}` }}
      >
        {/* The drawing occupies the centre 400x400 of the 700x440 plate. */}
        <div className="absolute inset-y-[4.5%] left-[21.43%] w-[57.14%] text-tb-ink">
          <Specimen
            name={specimen}
            className="h-full w-full"
            draw
            startOnView
            duration={SPECIMEN_DRAW_MS}
          />
        </div>

        {callouts.length > 0 ? (
          <>
            <DrawSVG
              html={callouts
                .map(
                  (c) =>
                    `<path d="M${c.from[0]} ${c.from[1]}L${c.to[0]} ${c.to[1]}" />`,
                )
                .join("")}
              viewBox={PLATE_VIEWBOX}
              className="absolute inset-0 h-full w-full text-tb-gold"
              strokeWidth={1}
              startOnView
              delay={SPECIMEN_DRAW_MS * 0.55}
              duration={520}
              stagger={120}
            />

            {callouts.map((c, i) => (
              <span
                key={c.label}
                className={[
                  LABEL,
                  "absolute whitespace-nowrap",
                  c.side === "left" ? "pr-2 text-right md:pr-3" : "pl-2 text-left md:pl-3",
                ].join(" ")}
                style={{
                  left: `${(c.to[0] / PLATE_WIDTH) * 100}%`,
                  top: `${(c.to[1] / PLATE_HEIGHT) * 100}%`,
                  transform:
                    c.side === "left"
                      ? "translate(-100%, -50%)"
                      : "translate(0, -50%)",
                }}
              >
                {/* Full label in the margin from md; its key numeral below. */}
                <span className="hidden md:inline">{c.label}</span>
                <span className="md:hidden" aria-hidden="true">
                  {i + 1}
                </span>
              </span>
            ))}
          </>
        ) : null}
      </div>

      {callouts.length > 0 ? (
        <ol className="mx-auto mt-8 flex max-w-[46rem] flex-wrap justify-center gap-x-6 gap-y-2 md:hidden">
          {callouts.map((c, i) => (
            <li key={c.label} className={`${LABEL} whitespace-nowrap`}>
              <span aria-hidden="true">{i + 1}</span>
              <span className="ml-2">{c.label}</span>
            </li>
          ))}
        </ol>
      ) : null}
    </>
  );
}
