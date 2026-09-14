# Terra Bloom — Audit, Checkpoint A

Report only. Nothing in the application has been changed. Every temporary edit made
for testing (Part F data edits, the renamed SVG) was restored, and `git status` was
confirmed clean after each one. No OneDrive EPERM occurred during the audit.

Environment: Next 16.3.3 production build (`next start`), Chrome via DevTools Protocol,
Firefox 147 headless via WebDriver BiDi, Node 22.14. Test scripts live in the session
scratchpad, outside the repository.

---

## 1. Triage table

Ordered most severe first. No Critical or High findings survived verification.

| # | Finding | Part | Severity | Status | Description |
|---|---|---|---|---|---|
| 1 | Colour shift dead after in-site navigation | E | Medium | Verified | Arriving at `/tea/butterfly-pea` by any link or browser back/forward: no pin is created, the glass stays indigo and only the first caption ever shows. Direct load and reload work. |
| 2 | Page content invisible when JavaScript does not run | B / D | Medium | Verified | `Reveal` server-renders `style="opacity:0;transform:translateY(20px)"` (15 blocks on home, 9 on Butterfly Pea). With scripts blocked, 28 text blocks on Butterfly Pea stayed invisible after scrolling the whole page. |
| 3 | 404 page is the Next default, and illegible in dark mode | E / H | Medium | Verified | There is no `not-found.tsx`. Next's default 404 sets `body{background:#000}` under `prefers-color-scheme: dark`, putting the site's header and footer at 1.23–1.87:1. |
| 4 | Plate callout clipped on phones | F / G | Medium | Verified | At 375 px wide, the Butterfly Pea label "Standard petal" starts at x = −45 px and reads "RD PETAL". The other two plates were not checked. |
| 5 | Ritual step numerals fail contrast | H | Low | Verified | `text-tb-gold/40` measures 1.35:1 on the ritual background, below even the 3:1 large-text threshold. |
| 6 | Shop heading level skip | H | Low | Verified | `/shop` goes from h1 straight to h3 (the product cards). There is no h2. |
| 7 | Mobile menu stranded after widening the viewport | E | Low | Verified | Opening the menu below 768 px and widening past it leaves the panel open. A full-screen scrim then covers the desktop nav, scroll stays locked and the menu button is hidden. Clicking the scrim or pressing Escape recovers. |
| 8 | Resizing while pinned can jump to page top | E | Low | Verified (Chromium) | While pinned in the colour shift, scroll reset to 0 in 2 of 3 resizes: once on a height change, once crossing 768 px. A width-only resize held its position. |
| 9 | Accent wash depends on hidden history | E | Low | Verified | Tea→tea washes as designed. Home→tea does not. Shop→tea washes only if the tea differs from the last tea page viewed. |
| 10 | No error boundary | E | Low | Verified absence; behaviour UNVERIFIED | No `error.tsx` or `global-error.tsx`. I could not trigger a runtime error without editing code, so the resulting screen was not observed. |
| 11 | Individually-PENDING brewing fields render broken strings | F | Low | Verified | The types allow it (`string` fields accept `"—"`). The brew card shows "— minutes"; the `/brewing` table shows "— · 100°C" and "— minutes". |
| 12 | Prices are not validated | F | Low | Verified | `0` renders "₹0", `-150` renders "From ₹-150", `NaN` renders "₹NaN". All pass `tsc`. A string price is correctly rejected. |
| 13 | Specimen `name` can escape its directory | B | Low | Verified | `name="../../brand/cup"` reads `public/brand/cup.svg`. Every caller passes a literal or a map lookup, and reads happen at build, so it is not exploitable today. |
| 14 | Specimen `title` interpolated unescaped | B | Low | Verified (code) | `<title>${title}</title>` goes into `dangerouslySetInnerHTML`. There are currently no callers. |
| 15 | No security headers; framework advertised | D | Low | Verified | No CSP, HSTS, nosniff, Referrer-Policy, frame protection or Permissions-Policy. `X-Powered-By: Next.js` is sent. |
| 16 | Forced reflow in DrawSVG | I | Low | Verified | 167 ms of 175 ms total reflow (mobile, 4× CPU). `getTotalLength()` and a `strokeDasharray` write alternate inside one `map`, forcing a layout per path. |
| 17 | Hero wordmark flashes, then vanishes for ~1.6 s | I | Low | Verified | Server HTML paints the h1 at opacity 1 (59 ms). At 79 ms, SplitText and `gsap.from` set it to 0 until the first-visit delay ends. |
| 18 | ScrollTrigger shipped and initialised where unused | I / J | Low | Verified | `SplitLines` imports `./gsap`, which registers ScrollTrigger. Home loads a 122 kB chunk containing ScrollTrigger and runs its init (visible in the trace) without using it. |
| 19 | SVG source comments shipped to every visitor | J | Low | Verified | `Specimen` inlines raw file contents, including `<!-- -->` drafting notes, into both the HTML and the RSC payload (31 comment blocks on home). |
| 20 | No favicon, social preview or crawler metadata | J | Low | Verified | `/favicon.ico` returns 404 on every page load. There are no Open Graph tags, no canonical or `metadataBase`, and no `robots.txt` or `sitemap.xml`. |
| 21 | Footer copyright year frozen at build | J | Low | Verified | Static pages bake `© 2026`. It goes stale on 1 January without a redeploy. |
| 22 | Constitution has drifted from the code | J | Low | Verified | §4 still says "flower pods" and "use PENDING for every weight and price". §7 names eight components that do not exist, including `WhyLooseLeaf` (which contains a banned phrase), `InstagramStrip`, `SizeSelector` and `WhatsAppCTA`. |
| 23 | `.gitignore` has no editor directories | C | Low | Verified | `.vscode/` and `.idea/` are not ignored. None exist or are tracked today. |
| 24 | Dead modules and an unreferenced public file | C / J | Low | Verified | Zero imports: `components/motion/useScrollTriggers.ts`, `lib/contrast.ts`, `components/brand/Rule.tsx`. `public/botanical/specimens/lemon-balm.svg` is referenced nowhere yet is publicly served. |
| 25 | Dependencies behind on patch/minor | A | Note | Verified | next 16.3.5, react/react-dom 19.3.0, motion 13.2.0 are available. `npm audit`: 0 vulnerabilities. GitHub advisories for next@16.3.3: 0. |
| 26 | Lockfile carries a stale root entry | A | Note | Verified | The lockfile root still lists `@eslint/eslintrc`, and 6 extraneous optional wasm packages are in `node_modules`. `npm ci --dry-run` accepts the lockfile. |
| 27 | LegacyJavaScript (14.4 kB) is framework-owned | I | Note | Verified | All matches (`at`, `flat`, `flatMap`, `fromEntries`, `hasOwn`, `trimStart`/`trimEnd`) come from Next's own `polyfill-module.js`. None is app or library code. |
| 28 | CLS 0.01 → SplitText attribution | I | Note | UNVERIFIED | Not reproduced: CLS was 0.00 in both a throttled-mobile and a desktop trace, and the h1 height stayed 88 px through the split. |
| 29 | Composition data contradicts page copy | J | Note | Verified | Sleeping Beauty's `ingredients` is `PENDING` "until the owner confirms", while its intro names all four herbs. All tasting notes are marked PROVISIONAL in the source but render as fact. |
| 30 | Pinned colour shift has no heading | H | Note | Verified | The reduced-motion version has h2 "A squeeze of lemon changes everything". The animated version has none, so screen-reader heading navigation skips the section. |
| 31 | Unused font weight declared | J | Note | Verified | Lora 600 is requested and no class uses it. `@font-face` only; browsers do not download it. |
| 32 | Source rasters and working docs are committed | C | Note | Verified | `reference/` holds three JPEGs, plus the prompt docs and `.claude/launch.json`. `/reference/*` returns 404 from the server; nothing is exposed. |

### Severity notes

- **#1 Medium, not High.** It kills one of the four constitutional signature moments for the most common way of reaching the page. The page stays fully readable and orderable, so it does not "break the site". It is the first thing I would fix.
- **#2 Medium.** Nobody loses content today in a normal browser. It does hit anyone whose JS chunk fails to load on a poor connection, which is relevant to §1.5's audience. It is also exactly what a strict CSP would cause on deploy (see §3).
- **#4 Medium.** A visible defect on the primary target viewport.
- **#5 Low, not Medium.** The numerals repeat the order already given by the list and the step names, so they are arguably decorative. Taken literally, §1.4 ("all text") makes it a breach. That call is the owner's.
- **#8 Low.** It needs a resize during a roughly two-screen window. Phone rotation mid-pin is plausible, but not tested on a device.

### Root cause of #1, for the fix discussion

In `ScrollProvider`, the pathname effect calls `killAllScrollTriggers()`. It skips only the *first* run. On every later navigation React commits the new page first: `ColourShift`'s layout effect creates the trigger, and then the provider's passive effect runs and kills it. The comment beside the skip describes this ordering for mount but not for subsequent navigations. Toggling reduced motion rebuilds the pin without a pathname change, which is why that path works.

---

## 2. Clean sections

- **A. Dependencies:** 0 vulnerabilities across 444 packages. All direct dependencies are maintained, heavily used and on the approved list. The lockfile installs cleanly.
- **B. WhatsApp links:** 16/16 round-trips intact for `&`, `#`, `?`, newline, emoji and injected `&phone=`. There is a single `text` parameter, and the number is always a constant.
- **B. Dangerous sinks:** no `eval`, `new Function`, `innerHTML`, `document.write` or dynamic `import()`.
  - Only two `dangerouslySetInnerHTML` sites exist. Both are fed from repository files or constants.
  - No SVG contains script or event attributes.
- **B. External links:** all 6 external anchors carry `target="_blank" rel="noopener noreferrer"`.
- **C. Secrets:** none in the tree or in any of the 11 commits, and no `.env` files. `/reference`, `/CLAUDE.md`, `/package.json`, `/.git/config` and encoded traversal attempts all return 404. There are no rasters in `/public`.
- **D. Config:** `next.config.ts` has no permissive flags (no `ignoreBuildErrors`, no remote image patterns).
- **E. Memory:** 20 full cycles of all 11 routes (220 client navigations) were run:
  - Window/document/body listeners flat at 321 from cycle 4 to 20; the only change, +2 in cycle 1, is one-time plugin init.
  - One rAF loop throughout (≈124 callbacks/s), so there are no duplicate Lenis instances.
  - Observers flat (IntersectionObserver 30, ResizeObserver 2), DOM nodes flat at 384.
  - No orphaned pin-spacers or portals.
  - JS heap plateaued at about 8–9 MB.
- **E. Rapid navigation:** three tea hops 80 ms apart left no running wash, no stuck overlay, and header links remained clickable.
- **E. Reload while pinned:** scroll is restored, and the pin and colour match the restored progress (0.85).
- **E. Reduced motion toggled mid-session:** turning it on removes Lenis, the pin and the wash, shows the three-glass version and leaves no hidden headings. Turning it off restores everything, and the pin works. The toggle was simulated at the JS `matchMedia` layer; CSS media rules were not toggled.
- **E. Back/forward:** correct page and heading every time. The one failure is covered by #1.
- **F. Whole-block PENDING:** handled gracefully everywhere:
  - All prices PENDING: the shop and home "From" line is omitted, the selector shows "—", and the CTA still works.
  - Ingredients PENDING: the Composition section is omitted.
  - A tasting note PENDING: its row is omitted.
  - The whole `brewing` block PENDING: the brew card is omitted.
- **F. Long strings:** a 3× name, 5× tasting note and 400-character intro caused no horizontal overflow at 375 px.
- **F. Missing asset:** in dev only that route returns 500; the build fails loudly with ENOENT at prerender. This is the safe behaviour.
- **F. Hardcoded prices:** none outside `content/products.ts`.
- **G. Firefox 147 (automated):** all 11 routes render with no invisible content and no horizontal overflow. `backdrop-filter`, `100svh`, `color-mix()` and WAAPI are supported, and the colour shift scrubs indigo → pink.
- **H. Keyboard:** checked on all 11 routes. Every focusable element has an accessible name, `:focus-visible` and a 2 px outline, and there is no positive `tabindex`. Reveal-hidden elements become visible when focused.
- **H. Skip link:** visible on focus; Enter then Tab lands on the first link inside `<main>`.
- **H. Mobile menu:** `aria-modal`, labelled. Focus moves in, Tab wraps, Escape closes and returns focus to the button.
- **H. Size selector:** a real radio group with `aria-checked`, and price changes are announced via `aria-live` ("Price for 30 g: ₹400").
- **H. Decorative SVGs:** every inline `<svg>` on every route is `aria-hidden="true"`.
- **H. Colour shift without sight:** all three captions are exposed to assistive technology throughout, and the intro explains the lemon reaction.
- **H. Contrast:** every text colour passes on every surface (paper, ritual tint, all three accents at 18/40/55/100%, maroon CTA), including cream. The one exception is #5. The remaining `text-tb-gold` uses are SVG strokes, not text.
- **Storage:** every `sessionStorage` access is wrapped in try/catch.
- **Checks:** `tsc --noEmit` and `eslint` both exit 0.

---

## 3. Proposed security headers (not applied)

Verified by serving the production build through a local proxy that adds these headers. `next.config.ts` was not touched. Scope of verification:

- **`/tea/butterfly-pea`:** zero console violations. Fonts loaded, the size selector works, the colour shift pins and scrubs.
- **`/`:** loaded under the policy for two performance traces, but I did not inspect its console. Treat the other routes as unverified until checked.

```ts
// next.config.ts — proposal only
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'none'",
  "object-src 'none'",
  "frame-src 'none'",
  "worker-src 'self'",
  "manifest-src 'self'",
  "base-uri 'self'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    // Production only: next dev needs 'unsafe-eval' for Fast Refresh.
    if (process.env.NODE_ENV !== "production") return [];
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};
```

**Commentary**

- **`script-src` needs `'unsafe-inline'`; this was tested, not assumed.** Under `script-src 'self'`, Chrome blocked Next's three inline RSC scripts (`self.__next_f.push(...)`). The page then never hydrated and the content stayed invisible (finding #2). The alternatives each cost something:
  - Nonces force every route to render dynamically, giving up static generation, which this site is built around.
  - Per-page hashes change with every content edit.

  Because there is no user input, no forms, no third-party script and no user-generated content, `'unsafe-inline'` here gives up little. The CSP's real value on this site is `object-src`, `base-uri`, `form-action` and `frame-ancestors`.
- **`style-src` needs `'unsafe-inline'`.** The server HTML carries style attributes: Reveal's initial state, `color-mix()` accent backgrounds, and the colour-shift custom properties. GSAP and motion write styles through the CSSOM, which CSP does not block.
- **`img-src data:`** is kept for safety because Next and motion can emit data URIs. Nothing observed required it; it could be tightened after a check of all routes.
- **`connect-src 'self'`** covers RSC fetches and prefetches on client navigation. No analytics are used, so nothing else is needed.
- **WhatsApp and Instagram links** are top-level navigations, which CSP does not govern.
- **`upgrade-insecure-requests`** could not be exercised on `http://127.0.0.1`. It is harmless on an HTTPS deploy.
- **HSTS** is proposed without `preload`. Preload is a hard-to-reverse commitment for the whole domain and should be the owner's choice once the production domain is settled.
- **`X-Frame-Options: DENY`** duplicates `frame-ancestors 'none'` for older browsers.
- **`interest-cohort`** is deprecated and deliberately omitted.
- **Next 16.3.5** adds CSP nonces to loading/template script tags. That only matters if nonces are ever adopted.

---

## 4. Manual browser checklist

Firefox desktop was driven automatically. Safari on iPhone could not be. This checklist is written for someone who is not a developer.

**Before you start:** open the site's address on the phone. After each step, write "OK" or describe what you saw.

### iPhone (Safari)

1. **Home, first visit.** Open the home page in a new private tab.
   - The cup drawing should draw itself line by line over about a second and a half.
   - "TERRA BLOOM" should fade in shortly after.
   - Nothing should jump or shift.
2. **Header on scroll.** Scroll down slowly.
   - Once past the top, the header should gain a thin gold line under it.
   - Page content passing beneath the header should look softly blurred, not sharp.
3. **Scrolling feel.** Flick-scroll quickly up and down the home page.
   - Scrolling should feel normal for an iPhone: momentum, bounce at the ends.
   - It should not stick, stutter or lag behind your finger.
4. **Menu.** Tap the three-line menu button.
   - A panel should slide in from the right, and the page behind should not scroll.
   - Tap outside the panel: it should close.
   - Open it again and tap "Shop": you should land on Shop with the menu closed.
5. **Colour shift, reached by link.** From Shop, tap Butterfly Pea. Scroll down to the tall glass.
   - The glass should stay in place while you scroll.
   - The liquid should change from deep blue, to violet, to pink.
   - A lemon wedge should appear, and three captions should take turns.
   - Note: finding #1 predicts this will **fail** (no change) until it is fixed. Record what you see.
6. **Colour shift, reached directly.** Pull down to reload the Butterfly Pea page, then repeat step 5. This time it should work.
7. **Address bar.** In step 6, while the glass is held in place, scroll up a little so Safari's address bar reappears, then continue down.
   - The glass should not jump, and the colour should not snap back to blue.
8. **Rotate while held.** In step 6, while the glass is held, rotate the phone to landscape and back.
   - Record whether the page jumps to the top. Finding #8 predicts it may.
9. **Full-height hero.** On any tea page, the coloured area at the top should fill the screen exactly, not be hidden under Safari's toolbar or leave a gap.
10. **Size and order.** On any tea page, tap "30 g".
    - The price should change.
    - Tap "Order on WhatsApp": WhatsApp should open with a message naming that tea and "30 g".
11. **Botanical drawing labels.** On Butterfly Pea, find the flower drawing with labelled lines.
    - Check whether every label is fully readable. Finding #4 predicts "Standard petal" is cut off on the left.
12. **Reduce Motion.** Turn on Settings → Accessibility → Motion → Reduce Motion, then reload Butterfly Pea.
    - There should be three glasses side by side (blue, violet, pink) instead of the scrolling glass.
    - Nothing should animate, and all text should be visible.
13. **Dark mode 404.** Turn on dark mode (Settings → Display & Brightness → Dark). Visit a made-up address on the site, e.g. `/tea/nothing`.
    - Finding #3 predicts a black page with near-invisible header and footer. Record what you see.

### Firefox (desktop)

The automated run covered rendering and feature support. These are the visual checks automation cannot judge.

1. **Header blur.** Scroll the home page. The header background should blur the content beneath it, not show it sharply.
2. **Focus outlines.** Press Tab repeatedly from the top of any page.
   - The first press should show "Skip to content" in the top-left corner.
   - Every link and button after that should get a visible dark-red outline.
3. **Menu at narrow width.** Make the window narrow until the menu button appears, open the menu, and press Tab several times.
   - The focus should cycle only through the menu's links.
   - Escape should close it.
4. **Colour shift with the mouse wheel.** On Butterfly Pea (loaded directly), scroll with the mouse wheel through the glass. The colour change should be smooth, not stepped.
5. **Plate lines.** On each tea page, the thin gold lines from labels to the drawing should draw themselves in when scrolled into view. Afterwards they should be complete lines, not dashed.

---

## 5. Part I — carried-forward diagnoses, and proposed fixes with cost

| Item | Diagnosis | Proposed fix | Cost |
|---|---|---|---|
| LegacyJavaScript 14.4 kB | **Corrected.** The previous assumption was transpiled app or library code. It is Next's `polyfill-module.js`, shipped to all browsers by the framework. | Accept. There is no supported switch in Next 16 to drop it. | None. Worth recording so it is not re-investigated. |
| ForcedReflow | **Confirmed**, and located. `DrawSVG` measures `getTotalLength()` and writes `strokeDasharray` inside the same `map`. That is 167 ms of 175 ms at 4× CPU on mobile. ScrollTrigger's own init adds about 3 ms. | Split into two passes: read all lengths, then write all styles. | About 5 lines, no visual change. It reduces N forced layouts to 1 but does not remove that first measurement. |
| CLS 0.00 → 0.01 | **Not reproduced.** CLS was 0.00 in two traces, and the h1 height is unchanged across the split. The SplitText attribution is unsupported by current evidence. | None until it is reproduced. After deploy, check field CLS (CrUX or Vercel) before spending effort. | None now. |
| Hero flash (#17, found while diagnosing CLS) | The server-rendered wordmark paints visible for one frame, then `gsap.from` hides it for the first-visit delay. | Either make the hidden state exist before first paint (a class set by a tiny inline script when JS runs and motion is allowed), or leave the SSR text visible and animate lines from a less extreme start. | The first option adds an inline script, which the proposed CSP already allows. The second changes the choreography. Owner's call. |

---

## 6. Part J — what this audit's prompt did not think to ask

1. **"Does the headline interaction work when you arrive the normal way?"** The prompt tested navigating *away* mid-pin, reloading and resizing, all of which start from a direct load. Nobody reaches Butterfly Pea by typing its URL; they tap a card. By that route the colour shift never runs (#1). Every earlier stage verified it by loading the page directly, so this has been broken since route-change cleanup was added. The ordering comment in `ScrollProvider` covers mount only.

2. **"What does a visitor see if JavaScript fails?"** On a mid-range Android phone on a patchy Indian network, a chunk failing to load is ordinary. The server HTML hides most content behind inline `opacity:0` (#2). The same flaw would turn a well-intentioned strict CSP into a blank site. The static, server-rendered architecture otherwise degrades well; this one choice undoes it.

3. **"What happens at the edges of the design system?"** Two edges were never visited:
   - Dark mode: the default 404 inherits Next's dark stylesheet (#3).
   - The narrowest phone: the plate callout falls off-screen (#4).

   Both are what a real visitor meets before a designer does.

4. **"Does the data model agree with the page copy?"** Sleeping Beauty's ingredients are PENDING "until the owner confirms", yet the intro, and the constitution's own product table, names all four herbs (#29). Either the list is confirmed and should render, or the prose is asserting something unconfirmed. Tasting notes are PROVISIONAL in the source and render as fact. This is an owner question, not a code fix.

5. **"What is shipped that nobody meant to ship?"**
   - Drafting comments inside the SVGs go out in every page's HTML and again in the RSC payload (#19).
   - ScrollTrigger is downloaded and initialised on every page that uses a heading animation (#18). That contradicts the stated purpose of `gsap.ts`, which says plugins should load only where used.
   - Three modules are dead and one public SVG is orphaned (#24).

6. **"How will the site look when it is shared?"** This is a WhatsApp-ordered business whose links will travel through WhatsApp and Instagram. There are no Open Graph tags, so a shared link previews with no image and a generic title. There is no favicon (a 404 on every load), no `metadataBase`, robots or sitemap (#20). None of the audit parts touched discoverability.

7. **"What goes stale without a deploy?"** The footer year is baked at build (#21).

8. **"Does the constitution still describe the codebase?"** CLAUDE.md is read at the start of every session and overrides defaults. Yet §7 names eight components that do not exist, including one whose name contains a banned phrase, and §4 still instructs PENDING for prices that are confirmed (#22). A future session following it literally would be misled.

9. **Limits of this audit itself**, stated plainly:
   - No real iOS device was driven, so iOS momentum, address-bar resizing and `backdrop-filter` rendering rest on the manual checklist.
   - The reduced-motion toggle was simulated in JavaScript, not by the OS.
   - Memory was measured by listener, observer, node and heap counts without a forced GC.
   - The proposed CSP was console-verified on one route only.
   - Resize-while-pinned (#8) is intermittent and was reproduced in Chromium only.
   - Lighthouse was not rerun; the Stage 4 scores stand, but the four Medium findings show those scores did not catch everything that matters.
