# Terra Bloom — Project Constitution

You are building the marketing and catalogue website for **Terra Bloom**, a small-batch
herbal tea boutique in Jaipur, India. Read this file at the start of every session.
It overrides your defaults. When this file and a chat instruction conflict, ask.

---

## 1. Non-negotiables

Violating any of these is a build failure, not a style disagreement.

1. **Image licensing.** Every raster image must come from Unsplash, Pexels, Pixabay, or
   Wikimedia Commons (public domain / CC0 / CC-BY). No Google Images, no Pinterest, no
   images scraped from other tea brands. Record every image's source URL and license in
   `/content/image-credits.md` at the moment you add it. If you cannot find a properly
   licensed image, use an SVG illustration instead — never ship an unsourced file.
2. **No product misrepresentation.** Stock photography is used as *botanical and ambient
   imagery*, never captioned or `alt`-texted as a photograph of Terra Bloom's product.
   Write `alt="Dried chamomile flowers"`, never `alt="Terra Bloom Premium Chamomile Tea"`.
   Every stock image sits in a component that is trivially swappable — real product
   photography replaces these in Phase 2.
3. **No health claims.** Never write, and actively rewrite, any copy that states or implies
   a product treats, prevents, or improves a medical condition. Banned phrasings include:
   "regulates the nervous system", "improves skin health", "boosts immunity", "boosts
   energy", "aids digestion", "detoxifies". Permitted register: sensory description
   ("bright, floral, faintly grassy"), traditional-use framing ("long enjoyed as an evening
   cup"), and factual composition ("naturally caffeine-free", "whole flower, no dust").
   If a source document contains a banned claim, rewrite it and flag the change in your
   summary.
4. **Accessibility floor.** WCAG 2.2 AA contrast on all text. Visible keyboard focus rings
   on every interactive element. Semantic landmarks. All animation gated behind
   `prefers-reduced-motion`.
   **Ink opacity on text never goes below 70%.** The 55% and 60% values originally
   specified measure 3.57–4.40:1 and fail AA. Any future spec asking for lighter text is
   overridden by this rule.
5. **Performance floor.** Lighthouse mobile Performance >= 90, Accessibility 100, Best
   Practices >= 95. LCP under 2.5s on simulated 4G. This site's audience is on mid-range
   Android phones on Indian mobile networks. Desktop performance is not the target.
6. **No placeholder text ships.** No lorem ipsum, no `TODO` in rendered output. Where a
   real value is unknown, use the marked constant from `/content/products.ts` and surface
   it in your session summary so it can be filled in.

---

## 2. Stack — exact, do not substitute

| Concern | Choice | Notes |
|---|---|---|
| Framework | Next.js 16 (App Router) | `npx create-next-app@latest` |
| Language | TypeScript, strict mode | no `any` without a comment justifying it |
| Styling | Tailwind CSS v4 | CSS-first `@theme` config, not `tailwind.config.js` |
| Component motion | `motion` (formerly Framer Motion) | `npm i motion`, import from `motion/react` |
| Scroll motion | GSAP + ScrollTrigger | All GSAP plugins permitted — free for commercial use since v3.13. SplitText, DrawSVG, MorphSVG, MotionPath available. Import only the plugins a given route actually uses; keep them out of the base bundle via the existing registry pattern. |
| Smooth scroll | Lenis | `npm i lenis` |
| Fonts | `next/font/google` | self-hosted at build, no runtime CDN calls |
| Images | `next/image` | AVIF + WebP, explicit width/height, `sizes` always set |
| Content | TypeScript data files + MDX for long prose | no CMS in Phase 1 |
| Deploy | Vercel | |

Do **not** add: a state manager, a UI component library, a CMS, an animation library beyond
the three above, or any analytics package. If you believe one is needed, stop and ask.

Verify actual installed versions with `npm ls` before writing code against an API. Do not
assume from memory — Next.js 16 changed `next/image` defaults and made `params` async.

---

## 3. Brand

### Origin
Founded in Jaipur. Originally traded as **Sommeliers**; renamed **Terra Bloom** when that
name proved unavailable. Some legacy packaging and social posts still show the old name —
never reproduce "Sommeliers" anywhere on the site.

### Logo
A hand-drawn ink illustration of an ornate footed teacup with botanical sprigs rising from
it, under a maroon script wordmark reading "Terra Bloom". Ships as SVG at
`/public/brand/logo.svg` (wordmark + cup) and `/public/brand/cup.svg` (cup alone, used as
a repeating motif and for the stroke-draw animation).

Until the final asset arrives, the cup is stubbed as a simple SVG placeholder at the same
paths with the same viewBox. Build every component against these paths so the real file
drops in with zero code changes.

### Color tokens

```
--tb-paper       #FAF7F0   page background, warm off-white
--tb-ink         #1C1C1A   line art, body text
--tb-maroon      #6B1F35   wordmark, headings, primary CTA
--tb-gold        #C4A052   hairline rules, filigree, dividers
--tb-lavender    #C7C0F0   Butterfly Pea accent
--tb-cream       #F5EFE3   Premium Chamomile accent
--tb-rose        #E8C4C8   Sleeping Beauty accent
```

Every tea page adopts its accent as a tinted background wash. The accent never carries
text contrast on its own — text on accent is always `--tb-ink` or `--tb-maroon`, and you
must verify the ratio, not assume it.

### Typography

- **Display:** Cormorant Garamond. Headings only. Weights 300 and 500. Letter-spacing
  `0.02em` at large sizes. Never below 24px — it falls apart small.
- **Body:** Lora. 16px base, 1.7 line-height, max measure 68ch.
- **Utility:** Lora small caps for labels, eyebrows, and the price table.

### Type scale — ten steps, closed

Seven display steps, in rem:

| Token | rem | px | Use |
|---|---|---|---|
| `text-xs` | 0.875 | 14 | Eyebrows, small-caps labels |
| `text-base` | 1 | 16 | Body copy |
| `text-lg` | 1.25 | 20 | Lede, product tagline |
| `text-xl` | 1.75 | 28 | Smallest display size |
| `text-2xl` | 2.5 | 40 | Section headings |
| `text-3xl` | 3.75 | 60 | Page headings |
| `text-4xl` | 5.5 | 88 | Hero |

Three utility steps sit *below* the display scale, not between its steps:

| Token | rem | px | Use |
|---|---|---|---|
| `text-micro` | 0.75 | 12 | Plate callouts, tasting-note labels |
| `text-fine` | 0.8125 | 13 | Footnotes under the brew card and CTA |
| `text-note` | 0.9375 | 15 | The covered-cup note |

Do not invent sizes between the display steps. The three utility sizes below the scale are
fixed and closed — no further additions.

### Voice
Quiet, specific, unhurried. Short declarative sentences. Describe what something tastes,
looks, and smells like rather than what it does for you. No exclamation marks. No "elevate
your ritual", "indulge", "wellness journey", "curated experience", or any phrase that would
appear on every other tea site. Sentence case for buttons and labels.

**Banned phrases.** Nothing in this range contains *Camellia sinensis* — there are no tea
leaves and no leaves of any kind. Getting this wrong contradicts the caffeine-free claim,
which is the point of the range.

- **"tea leaves"** — never. The collective noun is "herbal infusion" or "tisane";
  individually they are dried flowers and herbs.
- **"loose leaf"** — never, including "loose-leaf" and "loose leaf tea". The argument
  against tea bags is made as whole flower heads versus the broken fragments and dust
  that fill a bag, not as leaf format.

The product names themselves ("Premium Chamomile Tea", "Butterfly Pea Flower Tea") are
canonical and stay as they are. Everything else follows the rules above.

---

## 4. Products

Canonical data lives in `/content/products.ts`. Three products:

| slug | Name | Accent | Character |
|---|---|---|---|
| `sleeping-beauty` | Sleeping Beauty Mixed Herbs Tea | rose | chamomile, rose petals, lavender, lemon balm; evening cup |
| `premium-chamomile` | Premium Chamomile Tea | cream | whole chamomile flower pods, single origin |
| `butterfly-pea` | Butterfly Pea Flower Tea | lavender | deep blue-violet, shifts to pink with lemon |

### VALUES PENDING — do not invent these

Source documents disagree. Packaging labels read 20g and 50g; the Instagram collection post
reads 10g at Rs 180/150/150 and 30g at Rs 500/400/400. MRP is blank on all labels.

Define these in `/content/products.ts` as:

```ts
export const PENDING = "—" as const;  // renders as an em dash, never as "TBD" or "0"
```

and use `PENDING` for every weight and price until the owner supplies confirmed values.
Where a price is `PENDING`, the size selector renders the size but shows the em dash and
the CTA still works. Do not guess. Do not average the two sources. Surface this in your
session summary every time.

Ingredient lists, brew temperature, steep time, grams per cup, and re-steep count are also
pending. Structure the fields, leave them `PENDING`, render the sections gracefully when
empty (omit the section entirely rather than showing an empty heading).

### The three pillar labels — settled, do not reopen

The home page pillars read **Antioxidants-rich**, **Caffeine-free**, **Microplastics-free**.

These are owner-mandated copy, reproduced from Terra Bloom's physical packaging. They were
queried against §1.3, reviewed by the owner, and confirmed. **They are exempt from §1.3.**

They are not to be rewritten, softened, reordered, or flagged again. This is a settled
decision, not an oversight to correct. `components/sections/Pillars.tsx` carries the same
note at the point of edit.

---

## 5. Ordering — WhatsApp only

There is no cart, no checkout, no payment integration. Every purchase CTA opens WhatsApp
with a pre-filled message.

```ts
export const WHATSAPP_PRIMARY = "919413238457";
export const WHATSAPP_SECONDARY = "919571095840";
```

Primary number on all product CTAs. Both listed in the footer and on Contact.

```ts
const href = `https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent(
  `Hi Terra Bloom, I'd like to order ${product.name} (${size}).`
)}`;
```

Button label: **"Order on WhatsApp"**. Not "Buy now", not "Add to cart".

Business address for the footer: A 32, Bhan Nagar, Queen's Road, Jaipur 302021.
Instagram: `@terrabloom_jaipur`.
Do not add an FSSAI licence field — it is deliberately out of scope for now.

---

## 6. Motion doctrine

The premium feeling comes from restraint. Four signature moments exist; everything else is
near-invisible.

**The four:**
1. **Cup stroke-draw** — on first load only, the logo cup's SVG paths draw themselves over
   ~1.4s using `stroke-dasharray`/`stroke-dashoffset`. Store a flag in `sessionStorage` so
   it does not replay on every navigation.
2. **Accent wash page transition** — navigating between tea pages sweeps the incoming
   accent color across the viewport, ~600ms.
3. **Butterfly pea color shift** — on that product page, a scroll-driven CSS gradient
   travels deep blue → violet → pink, representing what happens when lemon is added. Pure
   CSS gradient interpolation driven by ScrollTrigger. No image required.
4. **Botanical line-draw on scroll** — decorative SVG sprigs draw themselves once as they
   enter the viewport.

**Everything else:** opacity 0→1 with a 20px rise, 240ms, `cubic-bezier(0.22, 1, 0.36, 1)`,
staggered 60ms. Hover: 1.02 scale or a gold underline wipe, 180ms. Nothing bounces, nothing
rotates, nothing parallaxes more than 40px.

**Hard rules:**
- Wrap all of it: `@media (prefers-reduced-motion: reduce)` disables transforms and
  animations entirely, and the site must remain fully legible and navigable.
- Animate only `transform` and `opacity`. Never `top`, `left`, `width`, `height`.
- Kill GSAP ScrollTriggers on route change (`ScrollTrigger.getAll().forEach(t => t.kill())`).
- Disable the accent wash and any parallax below 768px.
- Lenis must be disabled when `prefers-reduced-motion` is set.
- The full GSAP plugin set being free (§2) does not relax any of the above. Restraint
  still governs, and the four signature moments are still the only four.
- **SplitText:** heading entrances only, never body copy. It must degrade to plain text
  under `prefers-reduced-motion`, and the full string must remain intact for screen
  readers — never leave a heading split into per-character spans that assistive
  technology reads out letter by letter.

---

## 7. Structure

```
/app
  layout.tsx                 root: fonts, Lenis, header, footer
  page.tsx                   home
  /shop/page.tsx
  /tea/[slug]/page.tsx       generateStaticParams from products.ts
  /story/page.tsx
  /brewing/page.tsx
  /contact/page.tsx
  /(legal)/privacy|terms|shipping/page.tsx
/components
  /brand      Logo, CupMark, Filigree, Rule
  /layout     Header, Footer, Nav, MobileNav
  /motion     Reveal, DrawSVG, AccentWash, ScrollProvider
  /product    ProductCard, SizeSelector, WhatsAppCTA, BotanicalList, BrewCard
  /sections   Hero, Pillars, Collection, Ritual, WhyLooseLeaf, InstagramStrip
/content
  products.ts
  copy/*.mdx
  image-credits.md
/public
  /brand      logo.svg, cup.svg, filigree.svg
  /botanical  line-art SVGs
  /images     licensed photography
```

---

## 8. Working agreement

- **Small commits, conventional messages.** Commit after each completed component.
- **Never run in parallel with another agent** on this repo. Commit before switching tools.
- **Verify, don't assume.** After any UI work, run the dev server and check the rendered
  page before reporting done.
- **Stop and ask** when: a pending value blocks a decision, a design choice isn't covered
  here, or a non-negotiable would have to bend. Do not resolve ambiguity by guessing.
- **End every session** with: what changed, what's pending, what needs the owner's input.
- Run `npx tsc --noEmit` before reporting any stage complete. Zero type errors is a
  condition of done.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
