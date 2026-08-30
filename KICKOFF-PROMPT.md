# Kickoff prompt — paste this into Claude Code

Read `CLAUDE.md` in the project root before doing anything. It is the project constitution
and it governs everything below.

You are building **Phase 1** of the Terra Bloom website. Phase 1 ships without real product
photography and without a gifting page. Both arrive in Phase 2.

Work through the six stages below **in order**. Stop at each checkpoint, show me what you
have, and wait for my go-ahead before continuing. Do not run ahead. A stage that looks
finished but hasn't been reviewed is not finished.

---

## Stage 1 — Scaffold and design system

Create the Next.js 16 project with TypeScript, Tailwind v4, and the App Router. Install
`motion`, `gsap`, and `lenis`. Confirm installed versions with `npm ls` and tell me what
you got.

Set up:
- Tailwind v4 `@theme` block with the seven color tokens and the seven-step type scale
  from `CLAUDE.md`. No other colors or sizes exist in this project.
- `next/font/google` for Cormorant Garamond (300, 500) and Lora (400, 500, 600).
- A `ScrollProvider` that mounts Lenis and disables it under `prefers-reduced-motion`.
- Placeholder `logo.svg` and `cup.svg` — a simple line-drawn footed teacup, single stroke
  weight, `viewBox="0 0 200 200"`, paths structured so they can be stroke-draw animated.
  The real asset will replace these at the same paths.
- `/content/products.ts` with the three products, the `PENDING` constant, and every unknown
  field set to `PENDING`.
- `image-credits.md` with its table headers ready.

**Checkpoint 1:** show me a single page rendering the palette swatches, the full type
scale, and the placeholder cup. Nothing else. I want to approve the foundation before
anything is built on it.

---

## Stage 2 — Layout shell and motion primitives

Build Header, Footer, MobileNav, and these motion components:

- `<Reveal>` — the standard fade-and-rise, with stagger support
- `<DrawSVG>` — stroke-dasharray path drawing, replays only when told to
- `<AccentWash>` — the page-transition color sweep, disabled below 768px

Header is minimal: cup mark left, four links (Shop, Story, Brewing, Contact), no CTA
button. It goes transparent over the hero and gains a paper background with a gold hairline
on scroll.

Footer: both WhatsApp numbers as `wa.me` links, Instagram, the Jaipur address, legal links,
and a gold filigree divider above it.

**Checkpoint 2:** show me the shell on an empty page, at 375px and 1440px, plus a screenshot
with `prefers-reduced-motion` forced on to prove motion is properly gated.

---

## Stage 3 — Product pages

Build `/tea/[slug]` first, and build **Butterfly Pea first** of the three. It is the hardest
page and it sets the quality bar the others must match.

Page structure, in order:
1. Full-viewport accent-washed hero: product name in Cormorant 300, a one-line sensory
   description, the cup mark stroke-drawing on entry
2. A short prose introduction, max 68ch, centered
3. **Butterfly pea only:** the scroll-driven color-shift section — a full-width gradient
   band travelling deep blue → violet → pink as the user scrolls, with a short caption
   explaining that a squeeze of lemon does this in the cup. Pure CSS gradient, no image.
   This is the single most important interaction on the site. Spend real effort here.
4. Botanical composition — each ingredient as a card with an SVG line drawing. Renders
   nothing if the ingredient list is `PENDING`.
5. Tasting notes — flavour, aroma, body, colour of the liquor
6. Brewing card — temperature, quantity, steep time, re-steep. Omit entirely if `PENDING`.
7. Size and price selector — sizes render, prices show the em dash where `PENDING`, and the
   price crossfades when the size changes
8. "Order on WhatsApp" CTA with the pre-filled deep link
9. Links to the other two teas

Then build Sleeping Beauty and Premium Chamomile against the same template with their own
accents and copy.

**Checkpoint 3:** the Butterfly Pea page alone, before you build the other two. If the
colour shift doesn't feel good, we fix it there rather than replicating a mediocre template
three times.

---

## Stage 4 — Home and remaining pages

Home, in order: hero (cup draw, wordmark, one line, single CTA to Shop) / four pillars with
line-draw icons / the collection as three accent-tinted cards / the brewing ritual as a
three-step horizontal sequence / a real argument for loose leaf over tea bags / Instagram
strip / footer.

Then Shop (a simple three-up grid), Story, Brewing Guide, Contact, and the three legal
pages. Write all copy yourself following the voice rules — plain, sensory, no claims. Show
me the Story and the loose-leaf copy separately for approval, since those carry the brand.

**Checkpoint 4.**

---

## Stage 5 — Imagery

Source images **only** from Unsplash, Pexels, Pixabay, or Wikimedia Commons. For each one,
append a row to `/content/image-credits.md` with the source URL, photographer, and licence
before you use it.

Prefer SVG botanical line art over photography wherever it works — it matches the logo and
costs nothing in bytes. Use photography sparingly, for texture and atmosphere.

Alt text describes the botanical subject, never the Terra Bloom product.

Every image goes through `next/image` with explicit dimensions and a `sizes` attribute.

**Checkpoint 5:** show me the credits file and a list of where each image is used.

---

## Stage 6 — Hardening

- Run Lighthouse on mobile. Report the four scores. Fix anything below the floor in
  `CLAUDE.md` and re-run.
- Keyboard-navigate every page. Every interactive element must show a visible focus ring.
- Test at 320px, 375px, 768px, 1024px, 1440px.
- Verify every WhatsApp link opens with the correct pre-filled text.
- Confirm no banned health-claim phrasing exists anywhere: grep the content directory.
- Confirm no image lacks a credits entry.
- Add metadata, Open Graph tags, `sitemap.ts`, `robots.ts`.

**Final report:** Lighthouse scores, the list of `PENDING` values still needing real data,
and anything you had to decide that `CLAUDE.md` didn't cover.

---

## Rules for this build

- Ask rather than guess. A wrong assumption costs more than a question.
- Never invent a price, a weight, an ingredient, or a brewing time.
- Never write a health claim, even if you find one in a source I gave you.
- Never use an image you cannot licence.
- Commit at every checkpoint before moving on.
