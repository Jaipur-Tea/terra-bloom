"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { killOrphanedScrollTriggers } from "./scrollTriggerRegistry";

/**
 * Owns ScrollTrigger teardown on client-side route changes.
 *
 * Document scrolling uses native browser scrolling (`scroll-behavior: smooth`
 * gated under `prefers-reduced-motion: no-preference` in `globals.css`).
 */
export default function ScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    killOrphanedScrollTriggers();
  }, [pathname]);

  return <>{children}</>;
}
