"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "./nav-links";
import { useIsClient, useReducedMotion } from "@/components/motion/useReducedMotion";

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * The panel slides in from the right at full height. Focus is trapped inside
 * it, Escape closes it, focus returns to the trigger, and the page behind it
 * cannot scroll (with scrollbar-width compensation to avoid layout shift).
 *
 * A close button lives inside the panel itself so it is always reachable above
 * the scrim/drawer stack. Widening past 768px automatically closes the menu.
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
    const { overflow, paddingRight } = document.body.style;
    const comp = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (comp > 0) {
      document.body.style.paddingRight = `${comp}px`;
      document.documentElement.style.setProperty("--tb-scrollbar-comp", `${comp}px`);
    }

    const items = () =>
      Array.from(panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);

    // Move initial focus inside the dialog once the panel is visible.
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

    const desktopMedia = window.matchMedia("(min-width: 768px)");
    const onViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) close();
    };

    document.addEventListener("keydown", onKeyDown);
    desktopMedia.addEventListener("change", onViewportChange);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", onKeyDown);
      desktopMedia.removeEventListener("change", onViewportChange);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      document.documentElement.style.removeProperty("--tb-scrollbar-comp");
      if (!desktopMedia.matches) {
        trigger?.focus();
      }
    };
  }, [open, close]);

  const overlay = (
    <>
      <div
        aria-hidden="true"
        onClick={close}
        className={[
          "fixed inset-0 z-[45] bg-tb-ink/30",
          reduced ? "" : "transition-[opacity,visibility] duration-[320ms] ease-tb",
          open ? "pointer-events-auto visible opacity-100" : "pointer-events-none invisible opacity-0",
        ]
          .filter(Boolean)
          .join(" ")}
      />

      <div
        id={panelId}
        ref={panelRef}
        role={open ? "dialog" : undefined}
        aria-modal={open ? true : undefined}
        aria-label={open ? "Site menu" : undefined}
        aria-hidden={open ? undefined : true}
        className={[
          "fixed inset-y-0 right-0 z-50 flex w-[min(20rem,85vw)] flex-col border-l border-tb-gold bg-tb-paper px-8 pt-24 pb-10",
          reduced ? "" : "transition-[transform,visibility] duration-[320ms] ease-tb",
          open ? "pointer-events-auto visible translate-x-0" : "pointer-events-none invisible translate-x-full",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close menu"
          className="absolute top-3 right-6 grid h-11 w-11 place-items-center text-tb-ink"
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
            <path d="M5 5L19 19" />
            <path d="M19 5L5 19" />
          </svg>
        </button>

        <nav aria-label="Mobile navigation">
          <ul className="flex flex-col gap-6">
            {NAV_LINKS.map((link, i) => (
              <li
                key={link.href}
                style={
                  reduced || !open
                    ? undefined
                    : { transitionDelay: `${120 + i * 40}ms` }
                }
                className={[
                  reduced ? "" : "transition-[opacity,transform] duration-[240ms] ease-tb",
                  open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <Link
                  href={link.href}
                  onClick={close}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className="font-display text-xl font-light tracking-[0.02em] text-tb-maroon"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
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
