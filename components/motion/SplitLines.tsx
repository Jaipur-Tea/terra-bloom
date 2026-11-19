"use client";

import type { CSSProperties } from "react";
import { useReducedMotion } from "./useReducedMotion";

type SplitLinesProps = {
  /** Plain text only. Splitting markup is not supported and not wanted. */
  text: string;
  className?: string;
  as?: "h1" | "h2";
  /** Seconds before the entrance starts. */
  delay?: number;
};

/**
 * Heading entrance: subtle opacity and 10px vertical rise driven purely by CSS,
 * keeping GSAP and ScrollTrigger completely out of routes that do not pin.
 *
 * Plain text remains intact in a single DOM node for assistive technology and
 * paints immediately with zero flash-then-hide delay. Under reduced motion the
 * heading is completely static.
 */
export default function SplitLines({
  text,
  className,
  as: Tag = "h1",
  delay = 0,
}: SplitLinesProps) {
  const reduced = useReducedMotion();

  const classes = [className, reduced ? "" : "tb-heading-in"]
    .filter(Boolean)
    .join(" ");

  const style =
    reduced || !delay
      ? undefined
      : ({
          "--tb-heading-delay": `${Math.round(delay * 1000)}ms`,
        } as CSSProperties);

  return (
    <Tag className={classes} style={style}>
      {text}
    </Tag>
  );
}
