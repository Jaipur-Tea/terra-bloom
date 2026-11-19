"use client";

import { Children, isValidElement, useEffect, useRef, type CSSProperties } from "react";
import { useReducedMotion } from "./useReducedMotion";

export const TB_EASE = [0.22, 1, 0.36, 1] as const;

type Tag =
  | "div"
  | "section"
  | "ul"
  | "ol"
  | "li"
  | "p"
  | "span"
  | "header"
  | "footer"
  | "figure";

type RevealProps = {
  children: React.ReactNode;
  /** Milliseconds before the reveal starts. */
  delay?: number;
  /** Milliseconds between children. Omit for a single element reveal. */
  stagger?: number;
  as?: Tag;
  /** Element used to wrap each staggered child. Set to "li" inside a list so
   *  the wrapper does not break grid or flex layout. */
  itemAs?: Tag;
  once?: boolean;
  className?: string;
};

function revealStyle(delayMs: number): CSSProperties {
  const step = Math.min(delayMs / 80, 6);
  const entryStart = Math.round(step * 2.5);
  const entryEnd = Math.min(75, Math.round(40 + step * 5));

  return {
    "--tb-reveal-delay": `${delayMs}ms`,
    "--tb-entry-start": `${entryStart}%`,
    "--tb-entry-end": `${entryEnd}%`,
  } as CSSProperties;
}

/**
 * Progressive scroll reveal.
 *
 * Server HTML renders at full opacity (no inline `opacity: 0`), so content
 * remains readable even if JS fails on a slow mobile connection. Browsers
 * supporting CSS Scroll-Driven Animations (`animation-timeline: view()`) run
 * completely off the main thread; others fall back to an IntersectionObserver
 * class toggle.
 */
export default function Reveal({
  children,
  delay = 0,
  stagger,
  as = "div",
  itemAs = "div",
  once = true,
  className,
}: RevealProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (reduced) return;
    if (
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline", "view()")
    ) {
      return;
    }

    const root = ref.current;
    if (!root) return;

    const targets: HTMLElement[] =
      stagger === undefined
        ? [root]
        : Array.from(root.querySelectorAll<HTMLElement>(":scope > [data-tb-reveal]"));

    const pending: HTMLElement[] = [];
    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.top >= window.innerHeight * 0.95) {
        el.dataset.tbRevealState = "pending";
        pending.push(el);
      } else {
        el.dataset.tbRevealState = "visible";
      }
    }

    if (pending.length === 0 || typeof IntersectionObserver === "undefined") {
      for (const el of targets) el.dataset.tbRevealState = "visible";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target as HTMLElement;
          target.dataset.tbRevealState = "visible";
          if (once) observer.unobserve(target);
        }
      },
      { threshold: 0.1 },
    );

    for (const el of pending) observer.observe(el);
    return () => observer.disconnect();
  }, [reduced, stagger, once]);

  const Container = as as React.ElementType;
  const Item = itemAs as React.ElementType;

  if (reduced) {
    return (
      <Container className={className}>
        {stagger === undefined
          ? children
          : Children.map(children, (child, i) =>
              isValidElement(child) ? <Item key={i}>{child}</Item> : child,
            )}
      </Container>
    );
  }

  if (stagger === undefined) {
    return (
      <Container
        ref={ref}
        data-tb-reveal=""
        className={className}
        style={revealStyle(delay)}
      >
        {children}
      </Container>
    );
  }

  return (
    <Container ref={ref} className={className}>
      {Children.map(children, (child, i) =>
        isValidElement(child) ? (
          <Item key={i} data-tb-reveal="" style={revealStyle(delay + i * stagger)}>
            {child}
          </Item>
        ) : (
          child
        ),
      )}
    </Container>
  );
}
