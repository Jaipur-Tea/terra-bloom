"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setScrollTriggerSweeper } from "./scrollTriggerRegistry";

/**
 * Every GSAP plugin is permitted — all of them have been free for commercial
 * use since v3.13. CLAUDE.md §2.
 *
 * ScrollTrigger is registered here because it is the one plugin the shell
 * itself depends on. Any other plugin (SplitText, DrawSVG, MorphSVG,
 * MotionPath) should be imported and registered in the route that uses it, not
 * added here — this module is pulled in by every page that touches GSAP, and
 * the mobile performance floor in §1.5 does not have room for plugins nobody
 * on that page is using.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // Orphans only: a trigger whose element has left the document. A trigger
  // with no element cannot be judged and is left to its owner.
  setScrollTriggerSweeper(() => {
    ScrollTrigger.getAll().forEach((t) => {
      if (t.trigger instanceof Element && !t.trigger.isConnected) t.kill();
    });
  });
}

export { gsap, ScrollTrigger };
