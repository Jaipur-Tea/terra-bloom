"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { NAV_LINKS } from "./nav-links";
import { useIsClient, useReducedMotion } from "@/components/motion/useReducedMotion";
import { TB_EASE } from "@/components/motion/Reveal";
import { startLenis, stopLenis } from "@/components/motion/lenisRegistry";

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * The panel slides in from the right at full height. Focus is trapped inside
 * it, Escape closes it, focus returns to the trigger, and the page behind it
 * cannot scroll.
 *
 * Panel and scrim are portalled to <body>. They cannot live inside the header:
 * once it scrolls it gains `backdrop-filter`, which makes it a containing block
 * for `position: fixed` descendants and a new stacking context — the panel gets
 * clipped to the header's own box.
 *
 * Under reduced motion the panel simply appears — no slide, no stagger.
 */
export default function MobileNav({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const mounted = useIsClient();

  const close = useCallback(() => setOpen(false), []);

  // Close on navigation. Adjusted during render rather than in an effect, so
  // the panel never paints for a frame on the page it is leaving.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    const trigger = triggerRef.current;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    stopLenis();

    const items = () =>
      Array.from(panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);

    // The panel mounts in the same commit; focus it once it is in the DOM.
    const focusFrame = requestAnimationFrame(() => items()[0]?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = items();
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const inside = panelRef.current?.contains(active) ?? false;

      if (event.shiftKey && (active === first || !inside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !inside)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
      startLenis();
      trigger?.focus();
    };
  }, [open, close]);

  const panelTransition = reduced
    ? { duration: 0 }
    : { duration: 0.32, ease: TB_EASE };

  const overlay = (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            aria-hidden="true"
            className="fixed inset-0 z-[45] bg-tb-ink/30"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? { opacity: 1 } : { opacity: 0 }}
            transition={panelTransition}
            onClick={close}
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {open ? (
          <motion.div
            id={panelId}
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-y-0 right-0 z-50 flex w-[min(20rem,85vw)] flex-col border-l border-tb-gold bg-tb-paper px-8 pt-24 pb-10"
            initial={reduced ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduced ? { x: 0 } : { x: "100%" }}
            transition={panelTransition}
          >
            <nav aria-label="Menu">
              <ul className="flex flex-col gap-6">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={reduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { duration: 0.24, ease: TB_EASE, delay: 0.12 + i * 0.04 }
                    }
                  >
                    <Link
                      href={link.href}
                      onClick={close}
                      aria-current={pathname === link.href ? "page" : undefined}
                      className="font-display text-xl font-light tracking-[0.02em] text-tb-maroon"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );

  return (
    <div className={className}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="grid h-11 w-11 place-items-center text-tb-ink"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          aria-hidden="true"
          focusable="false"
        >
          {open ? (
            <>
              <path d="M5 5L19 19" />
              <path d="M19 5L5 19" />
            </>
          ) : (
            <>
              <path d="M3 7H21" />
              <path d="M3 12H21" />
              <path d="M3 17H21" />
            </>
          )}
        </svg>
      </button>

      {mounted ? createPortal(overlay, document.body) : null}
    </div>
  );
}
