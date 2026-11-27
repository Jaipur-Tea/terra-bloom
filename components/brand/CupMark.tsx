"use client";

import DrawSVG from "@/components/motion/DrawSVG";
import {
  CUP_BLOOM,
  CUP_BODY_PATHS,
  CUP_DETAIL_PATHS,
  CUP_SPRIG_PATHS,
  CUP_VIEWBOX,
} from "./paths";

type CupMarkProps = {
  className?: string;
  /** Stroke-draw the mark on mount. CLAUDE.md §6.1. */
  draw?: boolean;
  /** With `draw`, animate once per browser session under this key. */
  sessionKey?: string;
  duration?: number;
  strokeWidth?: number;
  /** Accessible name. Omit where the mark sits beside a text label, so screen
   *  readers do not hear the brand twice. */
  title?: string;
};

/** The footed teacup mark. Inherits `currentColor`, so set text colour on a
 *  parent rather than passing a fill. */
export default function CupMark({
  className,
  draw = false,
  sessionKey,
  duration = 1400,
  strokeWidth = 3,
  title,
}: CupMarkProps) {
  const detailStroke = Number((strokeWidth * 0.6).toFixed(2));
  const sprigStroke = Number((strokeWidth * 0.78).toFixed(2));
  const centreStroke = Number((strokeWidth * 0.75).toFixed(2));

  const body = (
    <>
      <g>
        {CUP_BODY_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g strokeWidth={detailStroke} strokeOpacity={0.72}>
        {CUP_DETAIL_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g strokeWidth={sprigStroke}>
        {CUP_SPRIG_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <path d={CUP_BLOOM.centre} strokeWidth={centreStroke} />
    </>
  );

  if (draw) {
    return (
      <DrawSVG
        viewBox={CUP_VIEWBOX}
        className={className}
        duration={duration}
        sessionKey={sessionKey}
        strokeWidth={strokeWidth}
        title={title}
      >
        {body}
      </DrawSVG>
    );
  }

  return (
    <svg
      viewBox={CUP_VIEWBOX}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {body}
    </svg>
  );
}
