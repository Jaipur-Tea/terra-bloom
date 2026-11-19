# Terra Bloom — Forensic Codebase, Runtime & Modernization Audit Report

**Audit Date:** 2026-11-19  
**Repository:** `c:\Users\aryam\OneDrive\Desktop\Terra Bloom` (`terra-bloom@0.1.0`)  
**Verification Basis:** Exhaustive read of all application source files, configuration files, documentation, and SVG assets; static TypeScript (`tsc --noEmit`), ESLint (`npm run lint`), and dependency (`npm ls --depth=0`) checks; inspection of `.next/static/chunks` bundle artifacts; and live browser inspection across all 12 routes on both **Desktop (`1440×900`)** and **Mobile (`390×844`)** viewports.  
**Target Audience & Constraints (per `CLAUDE.md`):** Jaipur-based small-batch herbal infusion boutique serving Indian mobile visitors on mid-range Android devices over 4G (`LCP < 2.5s`, Lighthouse Performance `>= 90`, Accessibility `100`, Best Practices `>= 95`), WhatsApp-only ordering, strict zero health-claims and zero `"tea leaves"` / `"loose leaf"` / `"Sommeliers"` rules, and WCAG 2.2 AA contrast (`>= 70%` ink opacity floor).

---

## Executive Summary

Terra Bloom is currently a clean, strictly typed, zero-backend **Next.js 16.3.3** static marketing and 3-product catalogue site with an intentional literary/herbarium editorial voice and a WhatsApp deep-link ordering flow. Under the hood, several issues from the repository's earlier `AUDIT-REPORT.md` (Checkpoint A) were patched in recent commits (`9d77430`–`23d59c8`), including the in-site `ColourShift` pin fix, phone `BotanicalPlate` numbered callout key, custom `not-found.tsx`, `<noscript>` reveal fallback, `DrawSVG` read/write batching, and production CSP headers.

However, **the application is neither launch-ready nor competitive by late-2026 editorial e-commerce standards**:

1. **Launch Blockers & Unfinished Content:**
   - **14 dashed `PolicyGap` boxes** ship visibly on legal pages (`/privacy`: 2, `/terms`: 6, `/shipping`: 6).
   - **Sleeping Beauty `ingredients: PENDING`** (`content/products.ts:153`) causes `Composition` to omit itself while `tagline` (`:141`), `tastingNotes.aroma` (`:159`), and `app/story/page.tsx:21` already name rose and/or chamomile. All three teas' tasting notes carry `PROVISIONAL` comments (`content/products.ts:111-119,154-162,188-195`).
   - **Zero photography** exists (`public/images/` is empty), and **7 of 17 SVG assets** are still marked `PLACEHOLDER` (`public/brand/cup.svg`, `public/brand/logo.svg`, `rose.svg`, `lavender.svg`, `lemon-balm.svg`, `divider-sprig.svg`, `lemon-wedge.svg`).
   - **Zero SEO/social-share infrastructure:** No `/favicon.ico` (triggers browser 404s), no `metadataBase`, no canonical URLs, no Open Graph / Twitter cards, no JSON-LD structured data, no `robots.ts`, and no `sitemap.ts` — fatal for a brand whose distribution relies on WhatsApp and Instagram link sharing.
   - **Broken Windows Dev Ergonomics:** Running default `npm run dev` (Next 16.3.3 Turbopack) panics with `HTTP 500` across `/`, `/shop`, and `/story` while processing `node_modules/lenis/dist/lenis.css` via PostCSS (`next dev --webpack` is required to boot).

2. **Confirmed Runtime, UX & Code Defects:**
   - **`MobileNav` burial & desktop resize stranding (`components/layout/MobileNav.tsx` + `Header.tsx`):** Opening the mobile menu raises the scrim (`z-[45]`) and drawer (`z-50`) *above* `<header>` (`z-40`), hiding the header's `X` close button while `[role="dialog"]` itself renders **zero close buttons**; widening past `768px` leaves the drawer and scroll lock stranded over the desktop UI.
   - **Broken single-element `Reveal` `delay` (`components/motion/Reveal.tsx:38-45,98-111`):** Variant-level `transition` in `item.visible` silently overrides the element-level `delay` prop on `Ritual`, `WholeFlowers`, `/brewing`, and `/contact`.
   - **Full-width `.tb-link` underline (`components/product/ProductCard.tsx:54`):** Inside a flex column, `"Read more"` stretches to the full card inner width (`292px` desktop / `261.33px` mobile) rather than hugging the label.
   - **Sub-pixel overflow on `/tea/butterfly-pea` (`ColourShift.tsx:172`):** GSAP `.pin-spacer` sets integer widths (`1425px` / `375px`) against fractional body widths (`1424.67px` / `374.67px`), creating a `0.33px` horizontal scrollbar on both viewports.
   - **Accessibility & typography violations:** `/shop` skips `h1` → `h3`; `ColourShift` (animated), `TastingNotes`, and `SiblingTeas` lack section `h2`s; `Ritual` numerals (`01/02/03`) measure `1.35:1` contrast; **4 usages** violate the `24px` minimum size for `Cormorant Garamond`; no `error.tsx` or `global-error.tsx`.

3. **Late-2026 Experience & Performance Gap:**
   - Ships **~291.1 KB** of uncompressed animation/scroll runtime chunks (`motion` `132.1 KB` + `gsap`/`ScrollTrigger` `119.3 KB` + app shell with `lenis` `39.7 KB`) for simple fades and 1 scroll pin on a 3-SKU site targeting 4G Indian Android phones.
   - `/tea/butterfly-pea` spans **`8,827.58 px` (`9.81×` desktop viewport)** and **`8,872.74 px` (`10.51×` mobile viewport)** before reaching the only Order CTA at the bottom.
   - First-visit `HomeHero` flashes visible at SSR, then snaps to `opacity: 0` for `1.6s` (`SplitLines.tsx` + `HomeHero.tsx:15`), harming perceived LCP.
   - `Premium Chamomile` card and tasting band tint (`1.02:1`–`1.03:1` vs paper) is visually indistinguishable from the page background.

---

## Phase 1: Full Workspace & Architecture Mapping

### 1.1 Complete Directory Tree (excluding `node_modules`, `.git`, `.next`)

```text
Terra Bloom/
├── .claude/
│   └── launch.json
├── app/
│   ├── (legal)/
│   │   ├── layout.tsx
│   │   ├── privacy/page.tsx
│   │   ├── shipping/page.tsx
│   │   └── terms/page.tsx
│   ├── brewing/page.tsx
│   ├── contact/page.tsx
│   ├── shop/page.tsx
│   ├── story/page.tsx
│   ├── tea/[slug]/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components/
│   ├── botanical/
│   │   └── Specimen.tsx
│   ├── brand/
│   │   ├── CupMark.tsx
│   │   ├── Filigree.tsx
│   │   ├── Rule.tsx
│   │   └── paths.ts
│   ├── layout/
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── MobileNav.tsx
│   │   ├── PageHeader.tsx
│   │   ├── PolicyGap.tsx
│   │   └── nav-links.ts
│   ├── motion/
│   │   ├── AccentWash.tsx
│   │   ├── DrawSVG.tsx
│   │   ├── Reveal.tsx
│   │   ├── ScrollProvider.tsx
│   │   ├── SplitLines.tsx
│   │   ├── gsap.ts
│   │   ├── lenisRegistry.ts
│   │   ├── scrollTriggerRegistry.ts
│   │   ├── useReducedMotion.ts
│   │   └── useScrollTriggers.ts
│   ├── product/
│   │   ├── BotanicalPlate.tsx
│   │   ├── BrewCard.tsx
│   │   ├── ColourShift.tsx
│   │   ├── Composition.tsx
│   │   ├── Introduction.tsx
│   │   ├── OrderSection.tsx
│   │   ├── ProductCard.tsx
│   │   ├── PullQuote.tsx
│   │   ├── ScrollCue.tsx
│   │   ├── SiblingTeas.tsx
│   │   ├── TastingNotes.tsx
│   │   ├── TeaHero.tsx
│   │   ├── callouts.ts
│   │   └── glassGeometry.ts
│   └── sections/
│       ├── Collection.tsx
│       ├── HomeHero.tsx
│       ├── InstagramInvite.tsx
│       ├── Pillars.tsx
│       ├── Ritual.tsx
│       └── WholeFlowers.tsx
├── content/
│   ├── copy/                     # EMPTY DIRECTORY
│   ├── image-credits.md
│   └── products.ts
├── lib/
│   ├── accent.ts
│   └── contrast.ts
├── public/
│   ├── botanical/
│   │   ├── glyphs/               # bloom.svg, butterfly-pea.svg, chamomile.svg, drop.svg, pouch.svg, sleeping-beauty.svg
│   │   ├── objects/              # divider-sprig.svg, fragments.svg, glass.svg, lemon-wedge.svg
│   │   └── specimens/            # butterfly-pea.svg, chamomile.svg, lavender.svg, lemon-balm.svg, rose.svg
│   ├── brand/                    # cup.svg, logo.svg
│   └── images/                   # EMPTY DIRECTORY
├── reference/
│   ├── README.md
│   ├── butterfly-pea-source.jpeg (83,834 B)
│   ├── chamomile-source.jpeg     (105,452 B)
│   └── glass-source.jpeg         (58,048 B)
├── .gitignore
├── AUDIT-PROMPT.md               (11,880 B)
├── AUDIT-REPORT.md               (26,438 B)
├── CLAUDE.md                     (14,030 B + 10 lines appended by next dev)
├── KICKOFF-PROMPT.md             (6,434 B)
├── STAGE-3B-PROMPT.md            (9,024 B)
├── STAGE-4-PROMPT.md             (10,203 B)
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── tsconfig.tsbuildinfo
```

**Counts:** 12 app routes (1 dynamic SSG `[slug]` yielding 3 pages + 8 static routes + 1 `not-found.tsx`), 2 layouts, 35 component files, 9 helper/data/registry modules, 17 SVG assets, 0 raster assets in `public/images/`, 0 MDX files in `content/copy/`.

### 1.2 Exact Tech Stack & Installed Dependencies

Verified via `package.json`, `npm ls --depth=0`, `node -v`, and `npm.cmd -v`:

| Layer | Package / Tool | Exact Version | Configuration / Notes |
|---|---|---|---|
| Runtime & PM | Node.js / npm | `v22.14.0` / `10.9.2` | `package-lock.json` (`238,470 B`); no `pnpm`/`yarn`/`bun`. |
| Framework | `next` | `16.3.3` | App Router; static prerendering via `generateStaticParams`; `next.config.ts`. |
| UI Library | `react` / `react-dom` | `19.2.0` / `19.2.0` | Server Components default; Client Components opt-in via `"use client"`. |
| Language | `typescript` | `5.9.3` | `tsconfig.json`: `strict: true`, `target: "ES2022"`, `moduleResolution: "bundler"`, `@/*` → `./*`. |
| Styling | `tailwindcss` + `@tailwindcss/postcss` | `4.3.3` | CSS-first `@theme` in `app/globals.css:10-60` with `--color-*: initial` & `--text-*: initial`. No `tailwind.config.js` or CSS Modules. |
| Component Motion | `motion` | `13.1.1` | Imported from `motion/react` (`Reveal.tsx`, `MobileNav.tsx`, `OrderSection.tsx`). |
| Scroll & Text Motion | `gsap` | `3.15.0` | `ScrollTrigger` (`gsap.ts`, `ColourShift.tsx`), `SplitText` (`SplitLines.tsx`). |
| Smooth Scroll | `lenis` | `1.3.26` | Mounted globally in `ScrollProvider.tsx:32`; imports `lenis/dist/lenis.css` at line 6. |
| Fonts | `next/font/google` | Built-in (`next@16.3.3`) | Self-hosted WOFF2: `Cormorant_Garamond` (`300`, `500`, normal/italic) + `Lora` (`400`, `500`, `600`, normal/italic) (`app/layout.tsx:8-25`). |
| Linting | `eslint` / `eslint-config-next` | `9.39.5` / `16.3.3` | Native flat config (`eslint.config.mjs`): `core-web-vitals` + `typescript`. |
| Type Definitions | `@types/node`, `@types/react`, `@types/react-dom` | `24.13.3`, `19.2.18`, `19.2.5` | Dev dependencies. |

**Dependency Hygiene Findings (`npm ls --depth=0` & `package-lock.json`):**
- **6 extraneous packages** sit in `node_modules`: `@emnapi/core@1.10.0`, `@emnapi/runtime@1.11.3`, `@emnapi/wasi-threads@1.2.1`, `@img/sharp-wasm32@0.35.4`, `@napi-rs/wasm-runtime@1.2.3`, `@tybys/wasm-util@1.0.3`.
- `package-lock.json:19,399` retains a stale root entry for `"@eslint/eslintrc": "^3"` not present in `package.json`.

### 1.3 Backend, CMS, API & Commerce Architecture

- **Backend / API Routes:** **None.** Zero files under `app/api/`, zero Server Actions, zero Route Handlers, zero database connections, zero authentication, zero `<form>` elements.
- **CMS / MDX:** **None.** `CLAUDE.md:58` specifies *"TypeScript data files + MDX for long prose"*, yet `content/copy/` is empty and no MDX packages (`@next/mdx`, `next-mdx-remote`, `contentlayer`) are installed. Prose lives as string arrays in `content/products.ts` and `app/story/page.tsx:19-25`.
- **Analytics / Third-Party Scripts:** **None.** Deliberately omitted (`CLAUDE.md:62`, `app/(legal)/privacy/page.tsx:41-45`).
- **E-Commerce / Checkout:** **WhatsApp-only deep links** (`content/products.ts:20-27,258-267`). Clicking `"Order on WhatsApp"` opens `https://wa.me/919413238457?text=Hi%20Terra%20Bloom%2C%20I'd%20like%20to%20order%20...` in a new tab. No cart, no multi-item ordering, no payment gateway.

### 1.4 Configuration, Environment & Documentation Audit

- **`.env*` & `.env.example`:** None present; no environment variables read in code (`process.env.NODE_ENV` is the only env read: `next.config.ts:59`, `Specimen.tsx:48`).
- **`AGENTS.md` / Root `README.md`:** Absent. Project guidance lives in `CLAUDE.md` (301 lines) and `reference/README.md` (18 lines).
- **Constitution Drift in `CLAUDE.md`:**
  - `CLAUDE.md:162` still describes chamomile as `"flower pods"`, whereas `content/products.ts:182,185,187` and `app/story/page.tsx:21` use `"whole flower heads"`.
  - `CLAUDE.md:176` instructs `"use PENDING for every weight and price until the owner supplies confirmed values"`, whereas `content/products.ts:129-132,171-174,204-207` now ship confirmed `10 g` / `30 g` weights and `₹150`/`₹400`/`₹180`/`₹500` prices.
  - `CLAUDE.md:274-278` lists 8 components that do not exist (`Logo`, `Nav`, `SizeSelector`, `WhatsAppCTA`, `BotanicalList`, `Hero`, `WhyLooseLeaf` [which itself contains the banned phrase `"loose leaf"`], `InstagramStrip`).
  - Note: Running `next dev` during this audit caused Next.js 16.3.3 (`node_modules/next/dist/server/lib/generate-agent-files.js`) to append a 10-line `<!-- BEGIN:nextjs-agent-rules -->` block at `CLAUDE.md:303-312`.
- **`next.config.ts:1-64`:**
  - `poweredByHeader: false` (`:52`), `images: { formats: ["image/avif", "image/webp"] }` (`:53-55`).
  - `headers()` returns production-only (`NODE_ENV === "production"`, `:59`) `SECURITY_HEADERS` (`:36-49`): `Content-Security-Policy`, `Strict-Transport-Security` (`max-age=63072000; includeSubDomains`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy`.
  - **Future Trap:** CSP defines `img-src 'self'` (`:22`) without `data:`, which will block SVG blur-up placeholders (`placeholder="blur"`) or inline data URIs once `next/image` is adopted.
- **`.gitignore:1-12` & `.claude/launch.json:1-11`:** `.gitignore` ignores `.next`, `.env*` (except `.env.example`), `tsconfig.tsbuildinfo`, etc., but lacks `.vscode/` and `.idea/`. Prompt logs (`KICKOFF-PROMPT.md`, `STAGE-3B-PROMPT.md`, `STAGE-4-PROMPT.md`, `AUDIT-PROMPT.md`, `AUDIT-REPORT.md`), `.claude/launch.json`, and `reference/*.jpeg` are tracked in the repo (not served under `public/`).

---

## Phase 2: Complete Current Progress & Feature Inventory

### 2.1 Pages & Layouts Inventory

Status Legend: **Complete** (functional & content-complete) · **Partial / Stubbed** (placeholder data, unfinished copy, or missing features) · **Broken / Defective** (runtime, layout, or semantic bug present).

| Route / File | Lines | Status | Exact Findings & Line Citations |
|---|---|---|---|
| `app/layout.tsx` | 61 | **Partial** | Self-hosts Cormorant Garamond & Lora (`:8-25`), mounts `ScrollProvider`, `Header`, `Footer`, and `<noscript>` CSS override (`:33-37,50-52`). **Gaps:** declares unused Lora `600` (`:20`); stale italic comment (`:11-12`); minimal `metadata` with no `metadataBase`, OG, Twitter, or favicon (`:39-42`); no `error.tsx`/`global-error.tsx`. |
| `app/(legal)/layout.tsx` | 24 | **Complete** | Shared `62ch` prose frame + `divider-sprig` footer divider (`:13-22`). |
| `app/page.tsx` (`/`) | 26 | **Partial / Defective** | Assembles 6 sections (`HomeHero`, `Pillars`, `Collection`, `Ritual`, `WholeFlowers`, `InstagramInvite`). Uses placeholder SVGs (`cup.svg`, `divider-sprig.svg`); zero photography; `Ritual` numerals fail contrast (`1.35:1`); `Reveal` single-item delays broken; `HomeHero` flashes wordmark on first visit; `ProductCard` `.tb-link` stretches full card width. |
| `app/shop/page.tsx` (`/shop`) | 37 | **Partial / Defective** | **Heading skip:** `PageHeader` `h1` (`PageHeader.tsx:18`) jumps straight to `ProductCard` `h3` (`ProductCard.tsx:40`) with no `h2`. Inherits `ProductCard` `.tb-link` width bug and `1.02:1` invisible cream fill on Chamomile. |
| `app/tea/[slug]/page.tsx` | 120 | **Partial / Defective** | SSG for 3 slugs (`:40-42`). **Butterfly Pea (`/tea/butterfly-pea`):** Provisional tasting notes (`products.ts:111-119`), placeholder `lemon-wedge.svg` & `cup.svg`, `.pin-spacer` `0.33px` horizontal overflow, animated `ColourShift` & `TastingNotes` lack `h2`, `9.81×` desktop height. **Sleeping Beauty (`/tea/sleeping-beauty`):** `ingredients: PENDING` (`products.ts:153`) hides `Composition` and activates `PullQuote` (`:85`), yet `tagline` (`:141`) and `tastingNotes.aroma` (`:159`) name rose & chamomile; placeholder `rose.svg`; doubly provisional tasting notes (`:154-162`). **Premium Chamomile (`/tea/premium-chamomile`):** Provisional notes (`:188-195`); `cream@40%` tasting band measures `1.03:1` vs paper; `TastingNotes` lacks `h2`. |
| `app/story/page.tsx` (`/story`) | 57 | **Stubbed / Placeholder** | Entire 5-paragraph narrative is marked `PLACEHOLDER COPY — awaiting the owner's own words` (`:10-25`); line 21 (`"one blend, built around chamomile"`) contradicts Sleeping Beauty `PENDING`; uses placeholder `lavender.svg` (`:35`). |
| `app/brewing/page.tsx` (`/brewing`) | 148 | **Partial / Defective** | 5 principles + responsive `Tea by tea` table. Uses `font-display` at `text-lg` (`20px < 24px` at `:126`); single-element `Reveal delay={i * 60}` is ignored (`:69`); individual `PENDING` fields in `brewing` would format as `"— · 100°C"` and `"— minutes"` (`:51,53`). |
| `app/contact/page.tsx` (`/contact`) | 89 | **Partial** | Static WhatsApp links (`2×`), Instagram link, Jaipur address. No form by design (`:18-20`), opening hours deliberately omitted (`:22-23`), `Reveal delay={80}` silently ignored (`:71`). |
| `app/(legal)/privacy/page.tsx` (`/privacy`) | 96 | **Partial / Stubbed** | Accurate static/zero-tracking claims (`:36-72`), but contains **2 `PolicyGap` boxes**: Hosting provider/IP retention (`:81-84`) and Privacy contact (`:89-93`). |
| `app/(legal)/terms/page.tsx` (`/terms`) | 82 | **Stubbed / Placeholder** | Contains **6 `PolicyGap` boxes** (`:27-31`, `:42-45`, `:53-56`, `:61-63`, `:68-71`, `:76-79`) covering legal entity/GST, order acceptance, tax inclusion, payment methods, cancellation, and governing law. |
| `app/(legal)/shipping/page.tsx` (`/shipping`) | 77 | **Stubbed / Placeholder** | **6 `PolicyGap` boxes** (`:30-33`, `:38-41`, `:46-49`, `:54-58`, `:63-66`, `:71-74`) covering delivery zones, timelines, fees, damage claims, returns, and refunds. |
| `app/not-found.tsx` (404) | 50 | **Complete** | Static paper-themed 404 with links to `/shop` & `/`. Uses placeholder `divider-sprig.svg` (`:21`). |

### 2.2 Complete Component, Module & Asset Classification

#### A. Components (`components/`)

| Component | Lines | Status | Classification Notes & Citations |
|---|---|---|---|
| `botanical/Specimen.tsx` | 141 | **Partial / Hardening Needed** | Server component reading SVGs from `public/botanical/*`. Ships 17 raw `<!-- ... -->` SVG comments into HTML/RSC (`:73`); `name` has no path-traversal allowlist (`:55-61`); `title` interpolated unescaped into `<title>${title}</title>` (`:137`). |
| `brand/CupMark.tsx` | 90 | **Partial (Placeholder Art)** | Renders placeholder cup paths from `paths.ts`. |
| `brand/Filigree.tsx` | 23 | **Complete** | Decorative gold SVG divider (`aria-hidden="true"`). |
| `brand/paths.ts` | 59 | **Partial (Placeholder Art)** | Hardcoded SVG path coordinates manually synced with `public/brand/cup.svg` (`:1-16`). |
| `brand/Rule.tsx` | 6 | **Dead Code (Unused)** | **0 imports** anywhere in the repository. |
| `layout/Footer.tsx` | 84 | **Partial** | 3-column footer; `new Date().getFullYear()` (`:14`) freezes year at static build time (`© 2026`). |
| `layout/Header.tsx` | 80 | **Defective** | `z-40` causes MobileNav's close `X` button to be buried behind `z-50` drawer (`:39`); duplicates scroll rAF listener (`:18-35`). |
| `layout/MobileNav.tsx` | 201 | **Broken / Defective** | Focus trap & Lenis stop/start work, **but** `[role="dialog"]` has 0 close buttons, Header `X` is hidden beneath scrim (`z-[45]`) and drawer (`z-50`), drawer stays stranded open when widening past `768px`, and uses duplicate `aria-label="Menu"` on dialog (`:124`) & inner `<nav>` (`:131`). |
| `layout/nav-links.ts` | 13 | **Complete** | Exports `NAV_LINKS` (4 routes) and `LEGAL_LINKS` (3 routes). |
| `layout/PageHeader.tsx` | 27 | **Complete** | Standard heading (`h1`) + intro (`p`) used by `/shop`, `/brewing`, `/contact`. |
| `layout/PolicyGap.tsx` | 23 | **Stub Scaffold** | Intentional bright rose/maroon dashed alert block (`role="note"`, `:13-21`); 14 instances active across legal routes. |
| `motion/AccentWash.tsx` | 82 | **Partial** | WAAPI sweep between tea pages; disabled `<768px` & under reduced motion. Module-scoped `lastWashedPath` (`:16`) skips wash on Home → Tea and revisits via Shop (`lastWashedPath` only updates when mounted on a tea page). |
| `motion/DrawSVG.tsx` | 191 | **Partial / Minor Defect** | Batched `getTotalLength()` read before dash write (`:105-109`). **Bug:** `html !== undefined` branch (`:180-182`) returns `<svg dangerouslySetInnerHTML={{ __html: html }} />` without injecting `<title>`, silently dropping `title` if ever supplied alongside `html`. |
| `motion/gsap.ts` | 29 | **Complete (Scope Issue)** | Unconditionally registers `ScrollTrigger` (`:19`), bloating every route that only uses `SplitLines`. |
| `motion/lenisRegistry.ts` | 27 | **Complete** | Module singleton exposing `stopLenis()` / `startLenis()`. |
| `motion/Reveal.tsx` | 133 | **Broken / Defective** | (1) `item.visible.transition` (`:43`) overrides single-element `transition={{ delay }}` (`:107`), making `delay` on single reveals a no-op; (2) SSR inline `opacity: 0` leaves content invisible if JS chunks fail on slow mobile 4G (only `<noscript>` recovers). |
| `motion/ScrollProvider.tsx` | 76 | **Complete** | Mounts Lenis globally and triggers `killOrphanedScrollTriggers()` on `pathname` change (`:71-73`). |
| `motion/scrollTriggerRegistry.ts` | 27 | **Complete** | Lazy sweeper registry avoiding root-layout GSAP import. |
| `motion/SplitLines.tsx` | 95 | **Partial / Performance Bug** | (1) Imports `./gsap` (`:4`), forcing `119.3 KB` `ScrollTrigger` onto Home, Chamomile, and Sleeping Beauty; (2) Hero `<h1>` flashes visible on SSR paint, then snaps to `opacity: 0` on `document.fonts.ready` (`:61-76`) for `1.6s` on HomeHero. |
| `motion/useReducedMotion.ts` | 63 | **Complete** | `useSyncExternalStore` hooks (`useReducedMotion`, `useIsDesktop`, `useIsClient`). |
| `motion/useScrollTriggers.ts` | 38 | **Dead Code (Unused)** | **0 imports** across the codebase (`ColourShift.tsx` calls `gsap.matchMedia()` directly). |
| `product/BotanicalPlate.tsx` | 106 | **Partial** | Desktop margin callouts + mobile numbered key (`1–4`). On mobile (`final_step_92.png`), `delay={SPECIMEN_DRAW_MS * 0.55}` (`990ms`) + `520ms` duration + `120ms` stagger leaves lower callout lines partially/un-drawn mid-scroll. |
| `product/BrewCard.tsx` | 103 | **Partial / Design Defect** | Uses `font-display text-lg` (`20px < 24px`) at `:73`; if `waterTempLabel` is confirmed while `waterTempC` were invalid or `steepMinutes` is `PENDING` (`"— minutes"`), raw string concatenations (`:34,39`) leak broken UI. |
| `product/callouts.ts` | 40 | **Complete** | Coordinates for `butterfly-pea` (3 callouts) & `chamomile` (4 callouts). |
| `product/ColourShift.tsx` | 281 | **Partial / Defective** | **Fixed:** In-site navigation pin & color scrub (`indigo` → `violet` → `rose-pink`), lemon wedge, and caption crossfades now work cleanly. **Defects:** (1) GSAP `.pin-spacer` causes `0.33px` horizontal scrollbar on both Desktop & Mobile; (2) Animated state renders **zero `<h2>`** while reduced-motion renders `<h2>A squeeze of lemon changes everything</h2>` (`:199`); (3) Reduced-motion state uses `font-display text-lg` (`20px < 24px`, `:210`). |
| `product/Composition.tsx` | 82 | **Partial** | Returns `null` when `ingredients === PENDING` (`:35`, affecting Sleeping Beauty). Multi-ingredient grid branch (`:57-77`) uses `font-display text-lg` (`20px < 24px`, `:68`). |
| `product/glassGeometry.ts` | 29 | **Complete** | Hardcoded liquid clip polygon coupled to `public/botanical/objects/glass.svg` (`:1-29`). |
| `product/Introduction.tsx` | 29 | **Complete** | Left-offset prose (`measure`) under placeholder `divider-sprig`. |
| `product/OrderSection.tsx` | 138 | **Complete** | Accessible `role="radiogroup"` with arrow/Home/End navigation, `aria-live="polite"` price announcement, and dynamic WhatsApp deep link. |
| `product/ProductCard.tsx` | 59 | **Defective** | (1) `<span className="tb-link ...">` (`:54`) is a direct child of `flex-col` `<Link>`, stretching `.tb-link` to full card width (`292px`/`261.33px`) so hover underline spans the card; (2) Cream card (`30%`) vs paper measures `1.02:1`; (3) Duplicates glyph map (`:8-12`) with `SiblingTeas.tsx:9-13`. |
| `product/PullQuote.tsx` | 24 | **Complete (Stopgap)** | Exists specifically to fill the gap while Sleeping Beauty `ingredients` is `PENDING` (`:7-10`). |
| `product/ScrollCue.tsx` | 41 | **Complete** | Animated gold hairline hidden past `100px` scroll or reduced motion; duplicates scroll listener from `Header.tsx`. |
| `product/SiblingTeas.tsx` | 61 | **Partial** | Missing section-level `<h2>` above sibling cards; duplicates `GLYPHS` map (`:9-13`). |
| `product/TastingNotes.tsx` | 65 | **Partial** | Renders 4 tasting fields with gold hairlines; lacks section `<h2>`; `cream@40%` fill measures `1.03:1` vs paper. |
| `product/TeaHero.tsx` | 84 | **Complete (Uses Placeholder Art)** | Renders `cup-hero` session draw + specimen watermark (`8%`/`12%` opacity) + `SplitLines` title. Uses placeholder `rose.svg` on Sleeping Beauty. |
| `sections/Collection.tsx` | 38 | **Complete** | Wraps 3 `ProductCard`s under `<h2>Three teas</h2>`. |
| `sections/HomeHero.tsx` | 79 | **Partial** | First-visit `1.6s` delay causes hero `<h1>` to flash visible then vanish (`SplitLines.tsx`); uses placeholder `CupMark`. |
| `sections/InstagramInvite.tsx` | 35 | **Stubbed** | Text-only link to `@terrabloom_jaipur` (`:5-11` notes no images/API feed exist). |
| `sections/Pillars.tsx` | 64 | **Complete** | 3 owner-mandated packaging labels (`Antioxidants-rich`, `Caffeine-free`, `Microplastics-free`, `:21-25`) inside gold-ringed glyph circles. |
| `sections/Ritual.tsx` | 101 | **Defective** | Numerals `01`, `02`, `03` (`:81`) use `text-tb-gold/40` on `.tb-ritual`, measuring **`1.35:1` contrast** (nearly invisible); asymmetric sprig connectors sit between columns 1–2 and 2–3 on desktop (omitted on mobile). |
| `sections/WholeFlowers.tsx` | 79 | **Partial** | Compares `chamomile` vs `fragments` SVGs; second `<Reveal delay={120}>` (`:39`) is broken (fires simultaneously with first). |

#### B. Data, Helpers & Public Assets (`content/`, `lib/`, `public/`)

| File | Size / Lines | Status | Notes & Citations |
|---|---|---|---|
| `content/products.ts` | 267 L | **Partial / Provisional** | Confirmed prices (`₹150/400`, `₹180/500`), WhatsApp numbers, Jaipur address. **Pending/Provisional:** `sleeping-beauty.ingredients = PENDING` (`:153`) contradicts `:141` & `:159`; all 3 `tastingNotes` marked `PROVISIONAL` (`:111,154,188`); `fromPrice`/`formatPrice` lack validation for `0`, negative, or `NaN` prices (`:244-255`). |
| `content/image-credits.md` | 25 L | **Empty Scaffold** | Table has 0 raster rows (`_No photography added yet_`, `:15`). |
| `lib/accent.ts` | 19 L | **Complete** | `accentMix` & `heroGradient` via CSS `color-mix(in srgb, ...)`. |
| `lib/contrast.ts` | 31 L | **Dead Code (Unused)** | **0 imports** anywhere in the codebase. |
| `public/brand/cup.svg` | 2,662 B | **Placeholder / Orphaned** | Marked `PLACEHOLDER MARK` (`:9`). **0 runtime imports** (components read inline `paths.ts` instead). |
| `public/brand/logo.svg` | 2,029 B | **Placeholder / Orphaned** | Marked `PLACEHOLDER LOGO` (`:3`), embeds fallback `Georgia` `<text>` (`:28`). **0 runtime references**. |
| `public/botanical/specimens/butterfly-pea.svg` | 1,344 B | **Complete (Ships Comments)** | Hand-traced 12 paths from `reference/butterfly-pea-source.jpeg`; lines 2–4 ship comment in HTML/RSC. |
| `public/botanical/specimens/chamomile.svg` | 3,401 B | **Complete (Ships Comments)** | Hand-traced 32 paths (18 rotated clones at `20°`, `:7-24`); stiff geometric appearance; ships comments. |
| `public/botanical/specimens/rose.svg` | 1,083 B | **Placeholder** | Marked `PLACEHOLDER` (`:2`). Used on `/tea/sleeping-beauty`. |
| `public/botanical/specimens/lavender.svg` | 998 B | **Placeholder** | Marked `PLACEHOLDER` (`:2`). Used on `/story`. |
| `public/botanical/specimens/lemon-balm.svg` | 941 B | **Placeholder & Unused** | Marked `PLACEHOLDER` (`:2`). **0 references** anywhere in code yet served publicly at `/botanical/specimens/lemon-balm.svg`. |
| `public/botanical/objects/divider-sprig.svg` | 518 B | **Placeholder** | Marked `PLACEHOLDER` (`:2`). Reused 4× across Home, Intro, Brewing, Legal, and 404. |
| `public/botanical/objects/lemon-wedge.svg` | 548 B | **Placeholder** | Marked `PLACEHOLDER` (`:2`). Used in `ColourShift` (`app/tea/[slug]/page.tsx:102`). |
| `public/botanical/objects/glass.svg` | 871 B | **Complete (Ships Comments)** | Hand-traced 5 paths coupled to `glassGeometry.ts`. |
| `public/botanical/objects/fragments.svg` | 2,487 B | **Complete (Ships Comments)** | 26 procedural polygon paths (`WholeFlowers.tsx:43`). |
| `public/botanical/glyphs/*.svg` (6 files) | 372–1,992 B | **Complete (Ship Comments)** | `bloom`, `drop`, `pouch`, `butterfly-pea`, `chamomile`, `sleeping-beauty`. All carry inline `<!-- ... -->` drafting comments sent in HTML/RSC. |

**Exact Inventory of All `TODO` / `FIXME` / `PLACEHOLDER` / `PROVISIONAL` / `PENDING` / Banned Terms:**
- `TODO` / `FIXME` / `HACK` / `XXX`: **0 occurrences** in source files.
- Banned phrases (`Sommeliers`, `tea leaves`, `loose leaf`, `elevate your`, `wellness journey`, `curated experience`, `indulge`): **0 occurrences in rendered UI**. (`"tea leaves"` & `"loose leaf"` appear only in a warning comment at `content/products.ts:8` and in `CLAUDE.md:278`'s stale `WhyLooseLeaf` entry).
- `PLACEHOLDER`: **7 SVGs** (`cup.svg:9`, `logo.svg:3`, `rose.svg:2`, `lavender.svg:2`, `lemon-balm.svg:2`, `divider-sprig.svg:2`, `lemon-wedge.svg:2`) + **1 full page** (`app/story/page.tsx:10-25`).
- `PROVISIONAL`: **3 tasting note blocks** (`content/products.ts:111-119`, `:154-162`, `:188-195`).
- `PENDING` / `PolicyGap`: `sleeping-beauty.ingredients` (`content/products.ts:153`) + **14 `PolicyGap` blocks** (`privacy` ×2, `terms` ×6, `shipping` ×6).

### 2.3 User Flow, Navigation, State Management & Ordering Logic

```mermaid
flowchart TD
    Header["Fixed Header (Cup -> /, Shop, Story, Brewing, Contact)"] --> Home["/ (Home: Hero -> Pillars -> Collection -> Ritual -> WholeFlowers -> Instagram)"]
    Header --> Shop["/shop (3 ProductCards)"]
    Header --> Story["/story (Placeholder Narrative)"]
    Header --> Brewing["/brewing (5 Principles + Tea Table)"]
    Header --> Contact["/contact (2x WhatsApp + IG + Jaipur Address)"]
    Home -->|HomeHero CTA| Shop
    Home -->|Collection Cards| Tea["/tea/[slug] (Butterfly Pea | Sleeping Beauty | Chamomile)"]
    Shop -->|ProductCards| Tea
    Brewing -->|Table Tea Links| Tea
    Tea -->|SiblingTeas| Tea
    Tea -->|OrderSection: Size Radio 10g/30g| WA["External: wa.me/919413238457?text=Hi Terra Bloom..."]
    Home -->|InstagramInvite| IG["External: instagram.com/terrabloom_jaipur"]
    Footer["Footer (3 Columns)"] --> Contact
    Footer --> Legal["/(legal)/privacy | /terms | /shipping (14 PolicyGap boxes)"]
```

- **State Management:** Zero external/global state library (`CLAUDE.md:61`). All state is local or module-scoped:
  - `Header.tsx:15`: `scrolled` (`window.scrollY > 80` via rAF)
  - `MobileNav.tsx:29,41`: `open` drawer boolean + `lastPath` synchronous close-on-navigation pattern
  - `OrderSection.tsx:22`: `selectedId` (`"10g"` default → `"30g"`)
  - `ScrollCue.tsx:10`: `past` (`window.scrollY > 100` via rAF)
  - `HomeHero.tsx:33`: `delay` read once from `sessionStorage.getItem("cup-home")`
  - `useReducedMotion.ts:34,52,61`: `useSyncExternalStore` wrappers (`useReducedMotion`, `useIsDesktop`, `useIsClient`)
  - Module-level singletons: `lenisRegistry.ts:15` (`controls`), `scrollTriggerRegistry.ts:19` (`sweeper`), `AccentWash.tsx:16` (`lastWashedPath`)
  - `sessionStorage` keys: `"cup-home"` (`HomeHero.tsx:9`), `"cup-hero"` (`TeaHero.tsx:56`) — both wrapped in `try/catch`.

---

## Phase 3: Live Visual & Runtime Inspection (`/browser`)

### 3.1 Dev Server Startup & Critical Runtime Finding

- **Default `npm run dev` (`next dev`, Next 16.3.3 Turbopack) Crashes on Windows (`HTTP 500`):** Immediately upon first request to `/`, `/shop`, and `/story`, Turbopack threw a fatal panic (`task-123.log`, visually verified in `final_step_12.png`):
  - `Error: Failed to write app endpoint /page` — `Caused by: [project]/node_modules/lenis/dist/lenis.css [app-client] (css) -> PostCssTransformedAsset::process -> evaluate_webpack_loader -> node process exited before we could connect to it with exit code: 0`.
  - Every route returned `HTTP 500 Internal Server Error` with a `1 Issue` Next.js error badge and console `Uncaught Error: An unexpected Turbopack error occurred`.
- **Workaround:** Switching to `npx.cmd next dev --webpack` booted cleanly in `974ms` and served all 12 routes reliably for the Desktop (`1440×900`) and Mobile (`390×844`) inspection.

### 3.2 Per-Route Inspection Matrix (Desktop `1440×900` & Mobile `390×844`)

*(Note: Document sizes & overflow measured live via browser inspection; heading hierarchies cross-verified against `.tsx` DOM source.)*

| Route | HTTP | Desktop `1440×900` (W × H px) | Mobile `390×844` (W × H px) | Overflow | Code-Verified Heading Tree (`<main>`) |
|---|---|---|---|---|---|
| `/` | 200 | `1424.67 × 5557.50` (`6.18×`) | `374.67 × 7166.23` (`8.49×`) | None | `h1` Terra Bloom → `h2` Three teas (`h3` ×3 products) → `h2` How to brew (`h3` Measure, Steep, Pour) → `h2` Whole flowers, not dust |
| `/shop` | 200 | `1424.67 × 1596.01` (`1.77×`) | `374.67 × 2665.45` (`3.16×`) | None | `h1` The collection → *(missing `h2`)* → `h3` ×3 products |
| `/tea/butterfly-pea` | 200 | `1424.67 × 8827.58` (`9.81×`) | `374.67 × 8872.74` (`10.51×`) | **`0.33px` scrollbar** (both viewports, `.pin-spacer`) | `h1` Butterfly Pea Flower Tea → `h2` Composition → *(animated `ColourShift` & `TastingNotes` have no `h2`)* → `h2` How we brew it → `h2` Butterfly Pea Flower Tea → `h2` ×2 Siblings |
| `/tea/sleeping-beauty` | 200 | `1424.67 × 5412.23` (`6.01×`) | `374.67 × 5646.00` (`6.69×`) | None | `h1` Sleeping Beauty Mixed Herbs Tea → *(`Composition` omitted; `TastingNotes` no `h2`)* → `h2` How we brew it → `h2` Sleeping Beauty Mixed Herbs Tea → `h2` ×2 Siblings |
| `/tea/premium-chamomile` | 200 | `1424.67 × 6133.10` (`6.81×`) | `374.67 × 6050.07` (`7.17×`) | None | `h1` Premium Chamomile Tea → `h2` Composition → *(`TastingNotes` no `h2`)* → `h2` How we brew it → `h2` Premium Chamomile Tea → `h2` ×2 Siblings |
| `/story` | 200 | `1424.67 × 1724.19` (`1.92×`) | `374.67 × 2236.98` (`2.65×`) | None | `h1` Our story |
| `/brewing` | 200 | `1424.67 × 3227.63` (`3.59×`) | `374.67 × 3970.75` (`4.70×`) | None (`704px` table inside `326.67px` scroll box on mobile) | `h1` How to brew → `h2` Water, Quantity, Time, Cover the cup, Again, Tea by tea |
| `/contact` | 200 | `1424.67 × 1387.38` (`1.54×`) | `374.67 × 1767.17` (`2.09×`) | None | `h1` Contact → `h2` WhatsApp, Instagram, Address |
| `/privacy` | 200 | `1424.67 × 2852.96` (`3.17×`) | `374.67 × 3681.74` (`4.36×`) | None | `h1` Privacy → `h2` What the site does, Cookies, Ordering, Hosting, Questions |
| `/terms` | 200 | `1424.67 × 2835.74` (`3.15×`) | `374.67 × 3314.11` (`3.93×`) | None | `h1` Terms → `h2` Who you are dealing with, Ordering, Prices, Payment, Cancellation, Governing law |
| `/shipping` | 200 | `1424.67 × 2754.94` (`3.06×`) | `374.67 × 3289.30` (`3.90×`) | None | `h1` Shipping and returns → `h2` Where we deliver, How long it takes, Delivery charges, If something arrives damaged or wrong, Returns, Refunds |
| `/nonexistent-audit-test` | 404 | `1424.67 × 1244.39` (`1.38×`) | `374.67 × 1454.38` (`1.72×`) | None | `h1` This page could not be found |

*(Plus `Footer.tsx:29,64`: `<h2>Get in touch</h2>` and `<h2>Legal</h2>` on every route.)*

### 3.3 Console, Hydration, Network & Webfont Telemetry

- **Console & Hydration:** Zero React hydration mismatch warnings and zero uncaught errors across all 12 settled routes on both Desktop and Mobile. *(One transient `Uncaught SyntaxError` in `/_next/static/chunks/app/layout.js:738` fired once during mid-compile `domcontentloaded` navigation to `/shop` and never recurred after webpack compile finished.)*
- **Network Requests (`>= 400`):** 0 failed asset/RSC requests across routes 1–11; expected `HTTP 404` on `/nonexistent-audit-test`. **Note:** No `favicon.ico` / `icon.svg` exists in `app/` or `public/`, so real desktop browsers requesting `/favicon.ico` receive a `404` even when automated Playwright skips favicon fetches.
- **Fonts:** `<html>` attaches both font variable classes (`__variable_065797 __variable_babd4c`), 4 self-hosted `.woff2` files under `/_next/static/media/` returned `200 OK`, and both `Cormorant Garamond` (headings/italic quotes) and `Lora` (body prose/small caps) rendered accurately across all routes.

### 3.4 Runtime & Visual Inspection Findings

1. **`MobileNav` Z-Index Burial & Resize Stranding (High UX Defect):**
   - At `390×844`, opening the menu mounts the `320px` drawer (`z-50`) and scrim (`z-[45]`) via `createPortal(..., document.body)`, burying `<header>` (`z-40`) and its `"Close menu"` (`X`) trigger (`x: 322, y: 12`, `44×44px`) completely underneath the opaque drawer. `[role="dialog"]` contains **`0` buttons**, leaving mobile users with no visible close affordance.
   - Resizing from `390×844` to `1440×900` while open leaves the `320×900` drawer and scroll lock stranded over desktop content while the trigger button vanishes (`md:hidden`).
2. **`ProductCard` Full-Width `.tb-link` Underline Bug:**
   - Inside `<Link className="... flex h-full flex-col ...">`, `<span className="tb-link mt-auto pt-8 ...">Read more</span>` stretches across the entire card inner width (`292px` on Desktop `/shop`, `261.33px` on Mobile `/` and `/shop`) because `flex-col` forces stretch alignment on flex items, overwriting `.tb-link`'s `display: inline-block` (`app/globals.css:268`). Hovering triggers a card-wide gold bar instead of a label-width underline.
3. **In-Site `ColourShift` Works — But Leaks `0.33px` Overflow:**
   - Navigating `/shop` → Butterfly Pea card → scrolling into `ColourShift` confirmed commit `9d77430` fixed Checkpoint A #1: pinning works on both Desktop and Mobile, `--tb-liquid-deep` interpolates from `rgb(46, 42, 107)` to `rgb(194, 65, 123)`, `--tb-shift-bg` shifts from lavender (`rgb(232, 229, 240)`-range) to rose, lemon wedge animates in, and all 3 captions crossfade.
   - However, GSAP's `.pin-spacer` applies integer pixel widths (`1425px` / `375px`) vs fractional scrollbar-adjusted body widths (`1424.67px` / `374.67px`), causing a `0.33px` horizontal scrollbar across `/tea/butterfly-pea`.
4. **Tea-to-Tea Navigation, `OrderSection` & `Reveal` Sweep:**
   - `/tea/butterfly-pea` → `Sleeping Beauty` triggers `AccentWash`, hides `Composition`, renders `PullQuote`.
   - Clicking `30 g` in `OrderSection` updates `aria-checked="true"`, transitions price `₹150` → `₹400`, and updates the `wa.me` link cleanly.
   - 15/15 `[data-tb-reveal]` elements on `/` settled at `opacity: 1` after scrolling on both Desktop and Mobile.
5. **Visual Aesthetic Critique (`final_step_92.png` & Multi-Route Inspection):**
   - **Mobile `BotanicalPlate` (`final_step_92.png`):** Numbered pin layout (`1`–`4` + legend below) prevents text clipping on `390×844` cleanly. **However:** (a) because callouts wait `delay={1800 * 0.55}` (`990ms`) + `520ms` + `120ms` stagger, pin `3`'s gold line appears half-drawn and pin `4`'s line hasn't appeared yet in `final_step_92.png`; (b) the chamomile flower outline looks overly geometric/mechanical (18 identical rotated petals); (c) the sticky translucent header shows clean backdrop blur, while the mobile page lacks any product photography or color warmth outside subtle cream/paper tones.
   - **`Ritual` Numerals & Sprigs:** `01 / 02 / 03` are barely legible (`1.35:1` contrast in `text-tb-gold/40` on `.tb-ritual`). Gold sprig connectors appear between columns on desktop, vanish on mobile.
   - **Surface Differentiation:** `Premium Chamomile` cards (`1.02:1` vs paper) and tasting band (`1.03:1` vs paper) look flat white/cream next to the lavender and rose cards.
   - **Visual Density vs Scroll Exhaustion:** `/tea/butterfly-pea` requires scrolling **`8,828 px`** (`~10` viewports!) before hitting the single `"Order on WhatsApp"` CTA, with `padding-block: 12rem` (`192px` top + `192px` bottom = `384px` empty gaps between sections on desktop).

---

## Phase 4: Code Quality, Performance, SEO & Accessibility Audit

### 4.1 Code Quality & Maintainability

- **Static Checks:** `npx.cmd tsc --noEmit` exits `0`; `npm.cmd run lint` exits `0` (0 warnings, 0 errors).
- **TypeScript Escape Hatches:** `0` explicit `: any` / `as any` / `@ts-` suppressions. Contains 4 `as string` CSS variable casts (`ProductCard.tsx:30-31`, `SiblingTeas.tsx:37-38`) and 2 `as React.ElementType` casts (`Reveal.tsx:72-73,76-77`).
- **Component Size Hotspots:** `ColourShift.tsx` (`281 L`), `content/products.ts` (`267 L`), `MobileNav.tsx` (`201 L`), `DrawSVG.tsx` (`191 L`), `app/brewing/page.tsx` (`148 L`), `Specimen.tsx` (`141 L`), `OrderSection.tsx` (`138 L`), `Reveal.tsx` (`133 L`).
- **Code & Asset Duplications:**
  - `PRODUCT_GLYPH` (`ProductCard.tsx:8-12`) duplicated verbatim as `GLYPHS` (`SiblingTeas.tsx:9-13`).
  - `useIsomorphicLayoutEffect` duplicated across 4 files (`DrawSVG.tsx:9-10`, `SplitLines.tsx:9-10`, `useScrollTriggers.ts:7-8`, `ColourShift.tsx:15-16`).
  - Scroll `requestAnimationFrame` throttle duplicated in `Header.tsx:18-35` and `ScrollCue.tsx:12-29`.
  - Cup mark geometry manually duplicated between `public/brand/cup.svg` and `components/brand/paths.ts`.
  - Glass clip path coupled manually between `public/botanical/objects/glass.svg` and `components/product/glassGeometry.ts`.
- **Missing Resilience Boundaries:** Zero `app/error.tsx`, `app/global-error.tsx`, or `app/loading.tsx`.
- **Design System & Data Integrity Violations:**
  - **Cormorant Garamond `< 24px` (`CLAUDE.md:105` violation):** 4 places apply `font-display text-lg` (`20px`): `app/brewing/page.tsx:126`, `BrewCard.tsx:73`, `ColourShift.tsx:210`, `Composition.tsx:68`.
  - **Unused Font Weight & Stale Comment:** `Lora` `600` declared at `app/layout.tsx:20` with zero consumers; comment at `app/layout.tsx:11-12` claims Cormorant italic is used *only* in product heroes, whereas `HomeHero.tsx:65`, `InstagramInvite.tsx:19`, and `PullQuote.tsx:17` also use it.
  - **Unvalidated Edge Formatting:** `fromPrice()` / `formatPrice()` (`content/products.ts:244-255`) emit `"₹0"`, `"₹-150"`, `"₹NaN"` on bad numeric input; `app/brewing/page.tsx:51,53` and `BrewCard.tsx:32-44` print `"— · 100°C"` / `"— minutes"` if individual sub-fields are `PENDING`.
  - **Build-Frozen Copyright:** `Footer.tsx:14` computes `new Date().getFullYear()` in a statically prerendered server component.

### 4.2 Performance & Core Web Vitals (CWV) Risks

Measured directly from `.next/static/chunks/` webpack/Next 16 output:

| Chunk Artifact | Size (Uncompressed) | Contents / Impact |
|---|---|---|
| `3byuobrkyz9bj.js` | `223.8 KB` | `react-dom` framework runtime |
| `2-rtuqsgzmno4.js` | `161.9 KB` | Next.js router & client internals |
| `3cjbzwlgkwc3a.js` | `132.1 KB` | **`motion` (`motion/react`)** loaded site-wide for `Reveal`, `MobileNav`, `OrderSection` |
| `2to4fph05vy2s.js` | `119.3 KB` | **`gsap` + `ScrollTrigger`** leaked onto Home & all tea pages via `SplitLines.tsx:4` |
| `0cz1d0mv5g_q7.js` | `110.0 KB` | Application/framework shared bundle |
| `0ox4tvsl8hewn.js` | `39.7 KB` | **App shell (`ScrollTrigger` + `motion` + `lenis`)** |
| `3w-dc6c2b4_jh.css` | `58.8 KB` | Tailwind v4 + `lenis.css` |
| `0h2qsuyze9ds1.js` | `14.0 KB` | Next.js module polyfills |

**Critical CWV Risks (Indian 4G Mobile Floor — `CLAUDE.md:37-39`):**
1. **Unused `ScrollTrigger` Tax (`119.3 KB`):** `SplitLines.tsx:4` imports `{ gsap } from "./gsap"`, and `gsap.ts:19` unconditionally calls `gsap.registerPlugin(ScrollTrigger)`. Thus `/`, `/tea/sleeping-beauty`, and `/tea/premium-chamomile` download and initialize `ScrollTrigger` despite never pinning or scrubbing anything (`CLAUDE.md:54` violation).
2. **Oversized Motion Overhead (`~291.1 KB` across motion/GSAP/Lenis chunks):** Using full `motion` + `GSAP` + `Lenis` solely for `opacity 0→1` reveals, a slide-out drawer, and 1 color pin inflates JS parse/hydration time on budget Android CPUs.
3. **Hero LCP / FOIT Delay (`1.6s` blank wordmark):** `HomeHero.tsx:56` server-renders `<h1>Terra Bloom</h1>` visible, then `SplitLines.tsx:61-76` waits for `document.fonts.ready` and sets `opacity: 0` via `gsap.from` for `1.6s` on first visit (`HomeHero.tsx:15`), causing a visible flash-then-disappear of the primary headline.
4. **Flaky-Network Blank Content (`Reveal.tsx:103`):** `Reveal` server-renders inline `opacity: 0; transform: translateY(20px)`. `app/layout.tsx:33-37,50-52` recovers only when `<noscript>` applies (JS disabled), **not** when JS is enabled on a slow/flaky 3G/4G connection whose hydration chunk stalls or fails — leaving 15 sections on `/` and 9+ sections on product pages invisible.
5. **HTML/RSC Payload Bloat (`Specimen.tsx:73`):** Inlines 17 SVG files verbatim with all `<!-- ... -->` drafting comments into both SSR HTML and the RSC payload.
6. **Unimplemented Raster Pipeline:** `public/images/` is empty and `next/image` is unused across the entire repository; adding photography later will require `sizes`, `priority` LCP tuning, and updating CSP `img-src` for blur placeholders.

### 4.3 Accessibility & Semantic HTML Audit

- **Verified Passes:**
  - Skip-to-content link (`Header.tsx:46`), `:focus-visible` 2px maroon outline (`app/globals.css:90-94`), zero positive `tabindex`.
  - `OrderSection.tsx:69-121`: True ARIA `role="radiogroup"` with roving `tabindex`, arrow/Home/End keyboard control, and `aria-live="polite"` price announcements.
  - All decorative SVGs mark `aria-hidden="true"`.
  - Verified WCAG 2.2 AA contrast ratios across main surfaces (`ink/paper` `15.95:1`, `ink70/paper` `6.09:1`, `ink70/lav40` `5.58:1`, `ink70/rose40` `5.66:1`, `ink70/cream40` `6.02:1`, `maroon/paper` `10.48:1`, `maroon/lav55` `8.15:1`, `maroon/rose55` `8.46:1`, `maroon/cream55` `10.10:1`, `paper/maroon` `10.48:1`).
- **Failures & Gaps:**
  1. `MobileNav` buried close button + 0 buttons inside `[role="dialog"]` + desktop resize stranding + duplicate `aria-label="Menu"` (`MobileNav.tsx:124,131`).
  2. `/shop` skips `h1` → `h3`.
  3. Animated `ColourShift` (`ColourShift.tsx:239-279`), `TastingNotes`, and `SiblingTeas` lack section `h2` headings.
  4. `Ritual` numerals (`01/02/03`) measure `1.35:1` (`gold/40` on `.tb-ritual`) — barely perceptible even though `aria-hidden="true"`.
  5. `DrawSVG.tsx:180-182` ignores `title` when `html !== undefined` (no `<title>` element injected into the `<svg>`).

### 4.4 SEO, Discoverability & Social Shareability Audit

- **Missing Core Infrastructure:**
  - No `metadataBase` in `app/layout.tsx` (required for resolving social preview URLs).
  - No `openGraph` (`og:title`, `og:description`, `og:image`, `og:type`, `og:locale: "en_IN"`) or `twitter` card metadata on any route. For a brand whose conversions depend on **WhatsApp and Instagram link sharing**, links today preview as plain text with zero visual card.
  - No `app/icon.svg` / `app/favicon.ico` / `app/apple-icon.png` / `app/manifest.ts`.
  - No `app/robots.ts` or `app/sitemap.ts`.
  - No `alternates.canonical` per route.
  - No JSON-LD (`Organization` / `LocalBusiness` for Jaipur boutique, `Product` + `Offer` with `INR` price & availability on `/tea/[slug]`, `HowTo` on `/brewing`, `BreadcrumbList`).

### 4.5 Security Audit

- **Strong Baseline:** `npm audit` clean (per `AUDIT-REPORT.md`), 0 secrets, `reference/` excluded from `public/`, all external `<a>` anchors use `target="_blank" rel="noopener noreferrer"`, WhatsApp queries safely encoded via `encodeURIComponent`, `sessionStorage` wrapped in `try/catch`, `next.config.ts:18-61` sets strict production CSP (`object-src 'none'`, `frame-ancestors 'none'`, `form-action 'none'`, `base-uri 'self'`), HSTS, `X-Frame-Options: DENY`, `nosniff`, and `Permissions-Policy`.
- **Hardening Gaps:**
  - `Specimen.tsx:55-61`: `name` is joined directly to filesystem path (`path.join(..., `${name}.svg`)`) with no `^[a-z0-9-]+$` allowlist check.
  - `Specimen.tsx:137`: `title` is interpolated raw into `<title>${title}</title>` inside `dangerouslySetInnerHTML`.
  - `next.config.ts:22`: `img-src 'self'` will require `data:` when `next/image` blur placeholders are introduced.

---

## Phase 5: Late-2026 Modernization Gap Analysis ("100× Upgrade" Blueprint)

### 5.1 Honest Late-2026 Critique: Why the Current Build Feels Dated & Underwhelming

1. **"Wireframe-as-Editorial" Void:** Replacing all photography with thin `1–2.5px` monochrome SVG line stubs (`7` marked `PLACEHOLDER`) and `384px` (`12rem` top/bottom) blank gaps between sections makes a tactile sensory tea brand feel sterile and unfinished rather than calm luxury. Tea is visceral — translucent ruby hibiscus/rose tints, golden chamomile blooms unfurling in glass, deep indigo turning magenta.
2. **Scroll Fatigue & Buried Conversion:** On `/tea/butterfly-pea`, a visitor on an Indian mid-range Android screen scrolls through **`8,872 px` (~10.5 screens)** of prose, callouts, and pins before discovering *how much it costs or how to buy* (`OrderSection` sits near the bottom).
3. **Flat Chromatic Hierarchy:** `Premium Chamomile` (`#F5EFE3` at `30–40%` over `#FAF7F0` paper) yields a `1.02:1`–`1.03:1` luminance delta — its cards and tasting band disappear into the background. `Ritual` numerals (`1.35:1`) are effectively invisible.
4. **Heavy 2021-Era JS Plumbing for Minimal Payoff:** Shipping `~291 KB` of `motion` + `gsap`/`ScrollTrigger` + `lenis` to perform `20px` fade-ups, a `1.6s` hero text block delay, and 1 pinned scroll glass violates both modern native browser capabilities (CSS Scroll-Driven Animations, View Transitions, native smooth scroll) and Terra Bloom's 4G Android mandate.
5. **Single-Item WhatsApp Friction & Zero Interactive Storytelling:** Customers wanting to order 2 or 3 teas (e.g., Chamomile + Butterfly Pea) must send separate WhatsApp messages one product at a time, and only Butterfly Pea has a signature interactive moment — Chamomile, Sleeping Beauty, and `/brewing` offer zero tactile engagement.

### 5.2 File-by-File Modernization Blueprint (Aligned with Terra Bloom's Brand Identity)

> **Constitutional Alignment Note:** Every recommendation below preserves Terra Bloom's quiet-luxury Jaipur identity, zero health claims, zero banned phrases (`"tea leaves"`, `"loose leaf"`, `"Sommeliers"`), WhatsApp-only ordering (`0` payment gateways), and WCAG AA >=70% ink floor. Where upgrades adjust `CLAUDE.md` constraints (e.g., tuning Chamomile's `#F5EFE3` surface contrast, replacing `Lenis`/`motion` heavy scroll wrappers with native CSS primitives, or introducing a multi-item WhatsApp Tasting Bag + real botanical photography), those require explicit owner confirmation (listed in Phase 6).

#### A. Design, Materiality & Editorial Typography

| File(s) | Exact Upgrade Specification |
|---|---|
| `app/layout.tsx` | Remove unused `Lora` `600` weight; add `metadataBase`, full Open Graph/Twitter config, JSON-LD `Organization`/`LocalBusiness`; move `<header>`/`<main>`/`<footer>` inside a semantic `<body className="tb-grain ...">` with subtle SVG cotton-paper grain overlay. |
| `app/globals.css` | Replace static display steps (`2.5rem`, `3.75rem`, `5.5rem`) with fluid `clamp()` tokens (`--text-4xl: clamp(3rem, 6vw, 5.5rem)`, `--text-3xl: clamp(2.125rem, 4vw, 3.75rem)`, `--text-2xl: clamp(1.75rem, 2.8vw, 2.5rem)`) so mobile headings feel editorial without clipping; enforce `font-variant-numeric: tabular-nums` on prices/tables; add `--color-tb-gold-ink: #8C6A25` (`>= 4.5:1` on paper) for numerals/labels while reserving `--color-tb-gold` (`#C4A052`) strictly for `1px` hairlines; enrich `Premium Chamomile` surface contrast (`--color-tb-cream-deep: #EFE4CC` + subtle gold edge) so cream cards clearly separate from `#FAF7F0` paper; replace `.js`-dependent inline hidden reveals with progressive CSS `.tb-reveal` driven by `@supports (animation-timeline: view())` or instant non-blocking CSS transitions. |
| `lib/accent.ts` | Support calibrated surface tokens (`cardRest`, `cardHover`, `bandTint`, `heroWash`) with guaranteed surface contrast against `--tb-paper` (solving Chamomile's `1.02:1` invisibility). |
| `public/images/` + `content/image-credits.md` + `components/botanical/BotanicalMedia.tsx` *(new)* | Pair authentic traced ink botanical plates with properly licensed macro/overhead photography (dried whole chamomile heads, dried butterfly pea blossoms, translucent teacup liquor) rendered via `next/image` with explicit `sizes`, `AVIF/WebP`, warm paper blending (`mix-blend-multiply` or soft paper vignette frames), and descriptive botanical-only `alt` text (`CLAUDE.md §1.2`). |
| `components/botanical/Specimen.tsx` | Strip `<!-- ... -->` comments at build/read time; enforce `^[a-z0-9-]+$` filename allowlist; XML-escape `<title>`; normalize stroke weights consistently across specimens. |

#### B. Modular Bento & Editorial Grid Layouts

| File(s) | Exact Upgrade Specification |
|---|---|
| `components/sections/HomeHero.tsx` | Split-screen editorial composition on desktop (`lg:grid-cols-[1.15fr_0.85fr]`): left side displays instant-paint `Cormorant Garamond` wordmark + tagline + primary `"Explore the three teas"` / `"Order Tasting Trio"` CTA; right side displays a framed botanical triptych/herbarium vignette pairing the animated `CupMark` with warm dried-flower photography/engraving. Eliminate the `1.6s` blank wordmark delay so LCP paints immediately. |
| `components/sections/Pillars.tsx` | Elevate from 3 floating sparse circles into an editorial **Apothecary Guarantee Strip** bounded by double `1px` gold hairlines: 3 equal columns with `smallcaps` labels, subtle botanical batch provenance badges (`Whole flower heads`, `Small-batch Jaipur`, `Zero plastic bags`), and tighter vertical padding (`py-14` vs `py-48`). |
| `components/sections/Collection.tsx` + `components/product/ProductCard.tsx` | Fix `.tb-link` full-width stretch by wrapping `"Read more"` in `self-center` / `w-fit`. Upgrade each card into a **Layered Herbarium Specimen Card**: top translucent liquor color swatch pill (`#2E2A6B`, `#C48F5A`, `#D9B35F`), botanical glyph/photo vignette, tasting trio micro-pills (`Flavour`, `Steep time`, `Price from ₹150`), and a quick **`+ Add to WhatsApp Bag`** secondary button alongside `"Explore"` link. |
| `components/sections/WholeFlowers.tsx` | Upgrade from stacked static SVGs into an interactive **Whole Flower vs. Tea Bag Dust Split Frame**: interactive toggle or drag-compare lens (`Whole Chamomile Head` vs `Bag Dust & Stems`) paired with crisp macro detail callouts explaining volatile oil retention without medical claims. |
| `components/sections/Ritual.tsx` | Fix `01 / 02 / 03` contrast using `--color-tb-gold-ink`; convert into a **3-Card Modular Editorial Bento Row** with continuous hairline progress rule across desktop columns, concise visual time/ratio cues (`Spoon · Lid · Strain`), and direct link to `/brewing`. |
| `app/tea/[slug]/page.tsx` + `TeaHero.tsx` | Compress overall page height from **`8,828px` to ~`4,000–4,600px`** by tightening vertical section padding (`py-20 lg:py-28` vs `py-48`) and turning the hero into an **Above-the-Fold Decision Monograph**: left column shows title, sensory tagline, ingredient composition pill, and compact inline **Size & Order / Add to Bag** selector; right column frames the botanical plate / macro flower specimen. Full-bleed `OrderSection` remains at the bottom as a closing anchor. |
| `components/product/TastingNotes.tsx` | Add explicit `<h2 className="sr-only">` (or subtle editorial eyebrow `<h2>Tasting profile</h2>`); redesign into an asymmetric **4-Cell Bento Tasting Ledger** showing Liquor Color Swatch chip (true color preview: Deep Indigo, Rose-Amber, Pale Gold), Flavour, Aroma, and Body. |
| `components/product/BrewCard.tsx` + `app/brewing/page.tsx` | Fix `text-lg` Cormorant violations (use `font-body` for table/values or `text-xl` `28px` Cormorant); replace mobile `overflow-x-auto` `704px` wide table on `/brewing` with responsive **Tea-by-Tea Mobile Monograph Cards** below `md`; embed an interactive **Live Steep Timer** (`5:00` / `6:00` / `10:00` Web Audio gentle chime + visual progress ring). |
| `app/story/page.tsx` + `app/contact/page.tsx` + `components/layout/Footer.tsx` | Replace `Story` placeholder prose with structured Jaipur Atelier timeline + packaging craftsmanship Bento gallery (once owner supplies real copy/photos); add 1-tap **WhatsApp Inquiry Quick-Intents** on `/contact` (`Place an order`, `Gifting & events`, `Wholesale`) + click-to-copy phone/address feedback; add dynamic or clean copyright display in `Footer.tsx` + direct Shop/Brewing quick nav column. |

#### C. Motion, Native Primitives & Interactivity

| File(s) | Exact Upgrade Specification |
|---|---|
| `components/motion/SplitLines.tsx` + `components/motion/gsap.ts` | **Decouple `ScrollTrigger` completely:** Have `SplitLines` import core `gsap` + `SplitText` directly (or use lightweight CSS `@keyframes` line/fade masks), removing the `119.3 KB` `ScrollTrigger` payload from `/`, `/tea/sleeping-beauty`, and `/tea/premium-chamomile`. Eliminate the SSR-visible → hidden → delayed fade flash on `HomeHero`. |
| `components/motion/Reveal.tsx` | Replace full `motion` (`132.1 KB`) `whileInView` wrappers with **zero-JS CSS Scroll-Driven Animations** (`animation-timeline: view()`) + a tiny `IntersectionObserver` `.tb-in` class progressive enhancement where SSR HTML is always `opacity: 1` unless JS attaches `.tb-anim-ready` — guaranteeing zero blank content on flaky 4G connections. Keep `LazyMotion` (`domAnimation`, ~15 KB) *only* for `MobileNav` and `OrderBagDrawer`. |
| `components/motion/ScrollProvider.tsx` + `AccentWash.tsx` | Evaluate removing `Lenis` (`39.7 KB` + Turbopack `lenis.css` crash trigger) in favor of native momentum scrolling (`scroll-behavior: smooth` gated by reduced motion) + native Next.js/CSS **View Transitions API** (`@view-transition`) for the accent wash, saving ~40 KB and eliminating Turbopack crashes and Lenis focus-scroll hacks. |
| `components/product/ColourShift.tsx` | Upgrade from passive scroll-only pin into a **Dual-Mode pH Alchemy Lab**: keep scroll scrubbing (fixed with `overflow-x: clip` wrapper so `.pin-spacer` never creates a `0.33px` scrollbar!) AND add an interactive **"Add Lemon Drops" tap/slider control** (0 → 3 drops) + live pH indicator (`pH 7.4 Indigo` → `pH 4.8 Violet` → `pH 3.1 Rose-Pink`) so mobile visitors can play with the color transformation instantaneously without scrolling 2.5 screens. Add semantic `<h2>` in animated state too. |
| `components/layout/MobileNav.tsx` + `Header.tsx` | Render a visible `Close` (`X`) button *inside* `[role="dialog"]`; add a `matchMedia("(min-width: 768px)")` listener to auto-close the drawer on viewport widen; deduplicate `aria-label`; add subtle `"Order on WhatsApp"` / `"Bag (n)"` utility trigger in header/drawer. |

#### D. UX, Conversion & Trust Architecture

| File(s) | Exact Upgrade Specification |
|---|---|
| `components/order/WhatsAppBagProvider.tsx` + `OrderBagDrawer.tsx` *(new)* | Client-only `localStorage`-persisted **WhatsApp Order Bag** (zero backend, zero checkout): lets visitors combine sizes across multiple teas (e.g., `1× Butterfly Pea (30 g) + 1× Sleeping Beauty (10 g)` or a 1-click **"Order All Three Tasting Trio"** bundle) and compiles a formatted multi-line WhatsApp order summary with estimated INR subtotal (`₹...`) into a single `https://wa.me/919413238457?text=...` message. |
| `components/product/StickyOrderBar.tsx` *(new)* | Lightweight mobile sticky bottom bar on `/tea/[slug]` showing selected tea, active size pill (`10 g · ₹150` / `30 g · ₹400`), and `"Order on WhatsApp"` / `"+ Add to Bag"` CTA once past the hero — eliminating the 8,800px scroll wall. |
| `app/opengraph-image.tsx` + `app/tea/[slug]/opengraph-image.tsx` + `app/icon.svg` + `app/robots.ts` + `app/sitemap.ts` *(new)* | Build-time Satori OG images rendering Terra Bloom's paper background, maroon Cormorant title, gold filigree, and tea accent band for instant rich link previews inside WhatsApp & Instagram DMs; add SVG favicon, `robots.txt`, and `sitemap.xml`. |
| `app/(legal)/*` | Keep `PolicyGap` alerts invisible behind launch gate checklist until owner confirms clauses, then replace all 14 blocks with crisp, collapsible or scannable Jaipur boutique policies. |

---

## Phase 6: Prioritized Execution Roadmap

### Milestone 1: Foundation, Bug Fixes, Hygiene & SEO Baseline
**Goal:** Eliminate every confirmed runtime bug, DX crash, accessibility error, security hardening gap, and missing SEO/share primitive without altering the core visual language yet.
- **Work Items:**
  1. **Fix Windows Dev Crash:** Remove `lenis/dist/lenis.css` import (inline its ~15 lines of CSS in `app/globals.css`) OR replace Lenis with native scroll so `npm run dev` (Turbopack) boots cleanly without `HTTP 500`.
  2. **Fix `MobileNav` (`MobileNav.tsx`, `Header.tsx`):** Add explicit close button inside `[role="dialog"]`, raise/align z-index layering, auto-close on `>= 768px` resize, deduplicate `aria-label="Menu"`.
  3. **Fix Layout & Motion Bugs:**
     - `ProductCard.tsx`: Wrap `"Read more"` with `self-center` / `w-fit`.
     - `ColourShift.tsx`: Prevent `.pin-spacer` `0.33px` overflow (`overflow-x: clip` + explicit `100%` width), add `<h2>` to animated branch, replace `font-display text-lg` (`20px`) with valid scale step.
     - `Reveal.tsx`: Move `delay` inside dynamic variant `visible` transition so single-element delays fire; adopt progressive `.js` safety so slow 4G connections never leave content stuck at `opacity: 0`.
     - `SplitLines.tsx` + `gsap.ts`: Decouple `ScrollTrigger` from `SplitLines` (`-119.3 KB` on Home, Chamomile, Sleeping Beauty) and eliminate the `1.6s` hero wordmark flash.
     - `Ritual.tsx`: Fix `01/02/03` `1.35:1` contrast using accessible gold-ink token.
     - `app/shop/page.tsx`, `TastingNotes.tsx`, `SiblingTeas.tsx`: Fix `h1` → `h3` skip and missing section `<h2>`s.
     - Fix 4 `< 24px` Cormorant Garamond violations (`app/brewing/page.tsx:126`, `BrewCard.tsx:73`, `ColourShift.tsx:210`, `Composition.tsx:68`).
  4. **Security, Cleanups & Error Boundaries:** Add `app/error.tsx` & `app/global-error.tsx`; harden `Specimen.tsx` (`^[a-z0-9-]+$` allowlist, `<title>` escaping, strip SVG `<!-- ... -->` comments); fix `DrawSVG.tsx` `html` + `title` branch; remove dead code (`Rule.tsx`, `useScrollTriggers.ts`, `contrast.ts`, `lemon-balm.svg`, unused `Lora 600` weight); remove extraneous wasm lock/node_modules drift; update `.gitignore` (`.vscode/`, `.idea/`).
  5. **SEO & WhatsApp Preview Baseline:** Add `metadataBase`, `app/icon.svg`, `app/robots.ts`, `app/sitemap.ts`, `app/opengraph-image.tsx`, `app/tea/[slug]/opengraph-image.tsx`, and JSON-LD (`Organization`, `Product`/`Offer`).
- **Exit Criteria:** `npm run dev` (Turbopack) returns `200 OK` on all routes; `tsc --noEmit` & `eslint` exit `0`; `0` console/hydration errors; `0` horizontal overflow on `/tea/butterfly-pea`; `0` heading skips; Lighthouse Accessibility `100`; rich OG previews generated.

### Milestone 2: Design System, Surface Depth, Media Pipeline & Lean Motion Core
**Goal:** Establish the late-2026 visual foundation (fluid typography, high-contrast surfaces, paper materiality, real photography pipeline, and sub-50 KB motion footprint).
- **Work Items:**
  1. Upgrade `app/globals.css` & `lib/accent.ts` with fluid `clamp()` display tokens, `--color-tb-gold-ink`, elevated `Premium Chamomile` surface tokens (`>= 1.2:1` card separation from paper), tabular numerals, and subtle cotton-rag paper surface depth.
  2. Build `components/botanical/BotanicalMedia.tsx` wrapping `next/image` (`AVIF/WebP`, `sizes`, `img-src 'self' data:` CSP update in `next.config.ts`) and populate `public/images/` + `content/image-credits.md` with licensed botanical macro imagery (waiting on or alongside Phase 2 real photography).
  3. Replace heavy `motion` (`132.1 KB`) + `Lenis` (`39.7 KB`) wrappers with CSS Scroll-Driven Animations + lightweight `LazyMotion` (`domAnimation`) solely for drawers/modals, keeping GSAP `ScrollTrigger` strictly isolated to `ColourShift`.
  4. Extract shared hooks/maps (`useIsomorphicLayoutEffect`, `useScrolledPast`, canonical `PRODUCT_GLYPH` in `content/products.ts`).
- **Exit Criteria:** Total first-load JS per route on Home/Shop reduced by `>= 60%`; mobile Lighthouse Performance `>= 95` on simulated 4G; `LCP < 1.8s`; every surface & card clearly legible.

### Milestone 3: Flagship Home, Tea Monograph Pages & Interactive Storytelling
**Goal:** Transform the site from a static scroll wall into an unforgettable, high-converting Jaipur botanical boutique experience.
- **Work Items:**
  1. Redesign `HomeHero`, `Pillars`, `Collection`/`ProductCard`, `Ritual`, and `WholeFlowers` into compact, photo-and-engraving Bento/editorial spreads (`/` height reduced from `5,557px` desktop / `7,166px` mobile to `~3,400px` / `~4,200px`).
  2. Redesign `/tea/[slug]` (`TeaHero`, `TastingNotes` swatch Bento, `BotanicalPlate` faster draw stagger, `ColourShift` dual scroll + interactive **"Add Lemon Drops" pH Lab**, `BrewCard` + `SteepTimer`, `StickyOrderBar`), cutting total scroll length roughly in half while keeping the buy selector immediate.
  3. Implement `WhatsAppBagProvider` + `OrderBagDrawer` (multi-tea WhatsApp order composition + `"Tasting Trio"` quick-add) and responsive mobile Brew Cards on `/brewing` + quick WhatsApp inquiry intents on `/contact`.
- **Exit Criteria:** Interactive pH Lab, Steep Timer, Whole-vs-Dust comparison, and multi-item WhatsApp Bag verified on Desktop (`1440×900`) and Mobile (`390×844`) with zero layout shifts (`CLS = 0.00`).

### Milestone 4: Final Brand Assets, Owner Content Sign-Off & Full QA
**Goal:** Replace every remaining stub/placeholder/provisional item and verify against production CSP & 4G mobile targets.
- **Work Items:**
  1. Drop in final hand-drawn ink brand assets (`cup.svg`, `logo.svg`, `paths.ts`, `rose.svg`, `lavender.svg`, `divider-sprig.svg`, `lemon-wedge.svg`, refined `chamomile.svg`) and real Jaipur product photography.
  2. Replace provisional tasting notes, Sleeping Beauty `ingredients: PENDING`, `Story` placeholder copy, and all 14 `PolicyGap` boxes with owner-confirmed copy.
  3. Update `CLAUDE.md` to reflect confirmed pricing, multi-item WhatsApp Bag, revised component architecture, and Chamomile surface adjustments.
  4. Full production build (`npm run build && npm run start`) verification across Chrome, Firefox, and mobile viewports with CSP active (`0` violations, Lighthouse Perf `>= 90`, A11y `100`, Best Practices `>= 95`, SEO `100`).

---

### Owner Decisions & Content Inputs Required Before Milestone 1–4 Completion

1. **Sleeping Beauty Composition (`content/products.ts:153`):** Confirm exact dried flowers/herbs list — currently `PENDING` while `tagline`, `tastingNotes.aroma`, and `app/story/page.tsx:21` already mention rose and chamomile.
2. **Cupped Tasting Notes & Brewing Verification (`content/products.ts:111-203`):** Verify all `PROVISIONAL` flavour/aroma/body/liquor/re-steep values against actual batches.
3. **14 Legal Policy Clauses (`Privacy`: 2, `Terms`: 6, `Shipping`: 6):** Provide hosting provider/privacy contact, legal entity/GST/jurisdiction, tax/payment/cancellation rules, delivery zones, timelines, charges, and food return/refund rules.
4. **Authentic Copy & Assets:** Supply founder's `Our story` copy (`app/story/page.tsx:10-25`), final hand-drawn ink SVG assets (to replace the 7 `PLACEHOLDER` SVGs), and real photography (or approve Unsplash/Pexels botanical stock photography in `content/image-credits.md` for Milestone 2 interim).
5. **Constitutional Approvals (`CLAUDE.md`):**
   - Approve replacing `Lenis` + `motion` `Reveal` with lighter native scroll + CSS Scroll-Driven Animations / `LazyMotion` for 4G mobile speed.
   - Approve warming `Premium Chamomile`'s surface accent (`#EFE4CC`) and adding a darker accessible gold-ink token (`#8C6A25`) for `Ritual` numerals.
   - Approve adding a multi-item **WhatsApp Tasting Bag** drawer (staying 100% WhatsApp-only with zero cart backend or payment gateway).
