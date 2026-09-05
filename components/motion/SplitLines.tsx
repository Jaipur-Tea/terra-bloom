"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "./gsap";
import { SplitText } from "gsap/SplitText";
import { useReducedMotion } from "./useReducedMotion";
import { TB_EASE } from "./Reveal";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText);
}

type SplitLinesProps = {
  /** Plain text only. Splitting markup is not supported and not wanted. */
  text: string;
  className?: string;
  as?: "h1" | "h2";
  /** Seconds before the first line moves. */
  delay?: number;
};

/**
 * Heading entrance: each line fades up 16px, 400ms per line, staggered 60ms.
 *
 * Headings only, never body copy — CLAUDE.md §6. Under reduced motion the
 * heading renders as plain, unsplit text and GSAP is never touched.
 *
 * `aria: "auto"` puts the original string on the element as an aria-label and
 * hides the generated line spans, so assistive technology reads the heading
 * once, whole, exactly as written. Lines — never characters — for the same
 * reason: a character split is read out letter by letter by some screen
 * readers even when it is nominally hidden.
 */
export default function SplitLines({
  text,
  className,
  as: Tag = "h1",
  delay = 0.15,
}: SplitLinesProps) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const reduced = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const element = ref.current;
    if (reduced || !element) return;

    const context = gsap.context(() => {
      // Splitting before the webfont loads measures the fallback's line breaks
      // and puts the wraps in the wrong places.
      const ready =
        typeof document !== "undefined" && "fonts" in document
          ? document.fonts.ready
          : Promise.resolve();

      let split: SplitText | undefined;
      let cancelled = false;

      void ready.then(() => {
        if (cancelled) return;
        split = SplitText.create(element, {
          type: "lines",
          aria: "auto",
          autoSplit: true,
          linesClass: "tb-split-line",
          onSplit(self) {
            return gsap.from(self.lines, {
              opacity: 0,
              y: 16,
              duration: 0.4,
              stagger: 0.06,
              delay,
              ease: `cubic-bezier(${TB_EASE.join(",")})`,
            });
          },
        });
      });

      return () => {
        cancelled = true;
        split?.revert();
      };
    }, element);

    return () => context.revert();
  }, [reduced, delay, text]);

  return (
    <Tag ref={ref} className={className}>
      {text}
    </Tag>
  );
}
