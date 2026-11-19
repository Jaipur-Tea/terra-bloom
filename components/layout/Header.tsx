"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import CupMark from "@/components/brand/CupMark";
import { useScrolledPast } from "@/components/motion/hooks";
import MobileNav from "./MobileNav";
import { NAV_LINKS } from "./nav-links";

/** Transparent over the hero; past this many pixels it takes on paper and a
 *  gold hairline. */
const SCROLL_THRESHOLD = 80;

export default function Header() {
  const scrolled = useScrolledPast(SCROLL_THRESHOLD);
  const pathname = usePathname();

  return (
    <header
      style={{ paddingRight: "var(--tb-scrollbar-comp, 0px)" }}
      className={[
        "fixed inset-x-0 top-0 z-40 border-b transition-[background-color,backdrop-filter,border-color] duration-[240ms] ease-tb",
        scrolled
          ? "border-tb-gold bg-tb-paper/92 backdrop-blur-[8px]"
          : "border-transparent bg-transparent",
      ].join(" ")}
    >
      <a href="#main" className="tb-skip">
        Skip to content
      </a>

      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[76rem] items-center justify-between px-6 py-3 md:px-10"
      >
        <Link
          href="/"
          aria-label="Terra Bloom, home"
          className="block text-tb-ink"
        >
          <CupMark className="h-11 w-11" strokeWidth={4} />
        </Link>

        <ul className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="tb-link text-base text-tb-ink"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <MobileNav className="md:hidden" />
      </nav>
    </header>
  );
}
