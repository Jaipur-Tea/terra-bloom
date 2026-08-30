"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setScrollTriggerKiller } from "./scrollTriggerRegistry";

/** Free-tier GSAP only. No Club GreenSock plugins. CLAUDE.md §2. */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  setScrollTriggerKiller(() => {
    ScrollTrigger.getAll().forEach((t) => t.kill());
  });
}

export { gsap, ScrollTrigger };
