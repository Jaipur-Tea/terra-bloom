"use client";

import { Children, isValidElement } from "react";
import { motion, type Variants } from "motion/react";
import { useReducedMotion } from "./useReducedMotion";

/** The house transition. CLAUDE.md §6: everything that is not one of the four
 *  signature moments is this and nothing else. */
export const TB_EASE = [0.22, 1, 0.36, 1] as const;
export const TB_DURATION = 0.24;

type Tag = "div" | "section" | "ul" | "ol" | "li" | "p" | "span" | "header" | "footer" | "figure";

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

const container = (delay: number, stagger: number): Variants => ({
  hidden: {},
  visible: {
    transition: {
      delayChildren: delay / 1000,
      staggerChildren: stagger / 1000,
    },
  },
});

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: TB_DURATION, ease: TB_EASE },
  },
};

/**
 * Fade from opacity 0 / translateY 20px to visible as the element enters the
 * viewport. Only `transform` and `opacity` are animated.
 *
 * Under reduced motion the children render immediately at full opacity with no
 * transform and no observer — not a zero-duration animation, but no animation
 * at all.
 *
 * The server renders the hidden state inline. `data-tb-reveal` marks every
 * element that starts hidden, so the root layout's <noscript> styles can show
 * them when JavaScript never runs.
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

  // `as` is constrained to the tags above; the motion proxy is indexed
  // dynamically, which its types cannot express without a cast.
  const Wrapper = motion[as] as React.ElementType;
  const Item = motion[itemAs] as React.ElementType;

  if (reduced) {
    const Plain = as as React.ElementType;
    const PlainItem = itemAs as React.ElementType;
    // The item wrappers are kept even with no animation, so the markup is
    // identical in both branches — otherwise a staggered <ul> would render
    // <div> children, which is invalid and loses the list semantics.
    return (
      <Plain className={className}>
        {stagger === undefined
          ? children
          : Children.map(children, (child, i) =>
              isValidElement(child) ? (
                <PlainItem key={i}>{child}</PlainItem>
              ) : (
                child
              ),
            )}
      </Plain>
    );
  }

  const viewport = { once, amount: 0.15 } as const;

  if (stagger === undefined) {
    return (
      <Wrapper
        data-tb-reveal=""
        className={className}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={item}
        transition={{ duration: TB_DURATION, ease: TB_EASE, delay: delay / 1000 }}
      >
        {children}
      </Wrapper>
    );
  }

  return (
    <Wrapper
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={container(delay, stagger)}
    >
      {Children.map(children, (child, i) =>
        isValidElement(child) ? (
          <Item key={i} data-tb-reveal="" variants={item}>
            {child}
          </Item>
        ) : (
          child
        ),
      )}
    </Wrapper>
  );
}
