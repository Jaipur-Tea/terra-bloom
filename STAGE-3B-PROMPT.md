# Stage 3B — Artwork, tasting notes, and the remaining two pages

`CLAUDE.md` governs. Checkpoint 3A is approved and committed at `9827a40`.

Work through the parts in order. Part A changes what every page looks like, so it comes
before anything else.

---

## Part 0 — Approved decisions, apply first

Both flagged conflicts from Checkpoint 3A are approved as you resolved them. Record them so
future sessions don't undo them.

1. **The type scale is ten steps, not seven.** Update `CLAUDE.md` §3 to document the full
   set: the seven display steps, plus `text-micro` (0.75rem), `text-fine` (0.8125rem) and
   `text-note` (0.9375rem) sitting *below* the display scale as utility sizes. Amend the
   "do not invent sizes between" rule to read: *"Do not invent sizes between the display
   steps. The three utility sizes below the scale are fixed and closed — no further
   additions."*

2. **Ink opacity floor.** Your raise from 55%/60% to 70% is correct and stays. Add to
   `CLAUDE.md` §1: *"Ink opacity on text never goes below 70%. The 55% and 60% values
   originally specified measure 3.57–4.40:1 and fail AA. Any future spec asking for lighter
   text is overridden by this rule."*

Commit these before Part A.

---

## Part A — Real artwork

Three finished drawings are in `/mnt/user-data/uploads` — or wherever I've placed them; ask
if you can't find them. They replace placeholders at the same paths.

- butterfly pea flower → `specimens/butterfly-pea`
- chamomile flower head → `specimens/chamomile`
- empty tumbler → `objects/glass`

### Tracing requirement

These are raster PNGs. They must be **centreline-traced**, not edge-traced. Edge tracing
converts each drawn line into a thin filled outline, producing two paths where one is
wanted and breaking `<DrawSVG>` entirely.

Every resulting path must be **strokeable**: `fill="none"`, `stroke="currentColor"`, with
`getTotalLength()` returning a sensible value. If a trace produces filled compound paths,
the trace is wrong — redo it rather than shipping art that can't animate.

Keep `viewBox` values as already established: `0 0 400 400` for specimens, `0 0 400 400`
for `glass`. If a traced drawing's natural aspect differs, letterbox it within the existing
box rather than changing the box.

Simplify aggressively after tracing. Fewer, longer paths animate better and weigh less.
Target under 40 paths per specimen. Report the path count for each.

### The glass — read carefully

`glassGeometry.ts` holds a liquid clip path traced to the *old* glass interior. The new
glass has a different silhouette, so **the clip path must be re-derived** or the gradient
will spill outside the outline.

The new drawing has a horizontal band near the bottom representing the base thickness. The
liquid must stop at the **upper** line of that band, not at the outer base — otherwise the
gradient appears to fill the solid glass bottom.

Re-derive, then verify visually at all four progress points. Do not assume it lines up.

### Glyphs

Do not generate new art. Derive `glyphs/butterfly-pea` and `glyphs/chamomile` by
**simplifying the new specimens** down to marks that read clearly at 64px: drop the stem,
drop the leaf, keep the flower head, reduce to the fewest paths that still identify the
flower. `viewBox` stays `0 0 200 200`.

`glyphs/sleeping-beauty` you flagged as ambiguous at 64px. Redraw it as a simple
three-element mark — a small rounded bloom, a slender sprig, and a single leaf, grouped —
prioritising a readable silhouette over botanical accuracy. It represents a blend, not a
species.

### Verify at real size

After swapping, look at each drawing **as it actually appears**: at 8% opacity in the hero,
at full size in the composition plate, and at 64px as a glyph. Art that reads well at
1024px square can disappear at 8% or turn to mud at 64px. Screenshot all three contexts for
each and tell me if any fails.

---

## Part B — Tasting notes

Current values are placeholders. Replace with the following, written from botanical
consensus. These are **provisional** — mark them in a code comment as awaiting verification
against an actual cupping.

Two to five words per value, as before.

### Premium Chamomile
- Flavour: `Soft apple and honey`
- Aroma: `Sweet hay, warm apple`
- Body: `Light, round, gently sweet`
- In the cup: `Clear pale gold`

### Butterfly Pea
- Flavour: `Mild, faintly earthy`
- Aroma: `Delicate, almost neutral`
- Body: `Light and clean`
- In the cup: `Deep indigo blue`

**On butterfly pea specifically:** do not write it as richly flavoured. It is known for
being close to flavourless — gently earthy and grassy, which is exactly why it takes lemon,
honey and blends so well. It is bought for its colour. Overselling the taste is a claim a
customer disproves on the first sip. The introduction copy should frame the mildness as a
feature: a cup you drink for how it looks and how little it imposes.

### Sleeping Beauty
- Flavour: `Floral, soft, honeyed`
- Aroma: `Rose and warm chamomile`
- Body: `Round and soothing`
- In the cup: `Warm rose-amber`

These assume a chamomile-and-rose-led blend. If the confirmed ingredient list contradicts
them, they get rewritten.

Nothing here may imply a health, calming, sleep, or wellness effect. "Soothing" describes
mouthfeel and is acceptable in that context only; if it reads as a health claim in the
surrounding sentence, change it.

---

## Part C — Premium Chamomile

Accent `--tb-cream`. Full template from the Stage 3 brief.

The design problem here is that the accent sits very close to `--tb-paper`, so the page
risks reading as undifferentiated beige. Compensate:

- Hero botanical opacity rises to **12%**, not 8%
- Lean harder on `--tb-gold` hairlines — the hero rule, section dividers, and the brew card
  border all carry more of the structure on this page
- The tasting-notes section, tinted at 25%, will be nearly invisible against paper. Raise
  its tint to **40%** and add a 1px gold hairline top and bottom to define the band

Its character is plainness done well. Whole flower heads, single origin, nothing else in
the packet. Composition gets the full botanical-plate treatment with three or four hairline
callouts — petals, the domed centre, the feathery leaf.

No pinned interaction. The colour shift is singular to Butterfly Pea.

---

## Part D — Sleeping Beauty

Accent `--tb-rose`. Full template.

`ingredients` remains `PENDING`, so **the Composition section omits itself entirely** — no
heading, no placeholder, no empty state. Build the multi-specimen layout anyway (three
plates across desktop, stacked on mobile) so the data drops in without a rebuild, and leave
it unrendered.

This is the most expensive product in the range at ₹500 for 30 g, and it is about to ship a
page with its largest section missing. Carry more weight elsewhere:

- Extend the introduction to two paragraphs rather than one
- Give it the fullest sensory line in the hero
- Consider a short pull-quote-style line between introduction and tasting notes — Cormorant
  italic, 2.5rem, offset left, a single sentence about it being the one blend in the range.
  Use judgement; if it feels like padding, leave it out and tell me.

Tell me in your summary exactly what the page is missing and how obvious the gap is.

---

## Part E — Logo

The real Terra Bloom cup mark has **not** arrived yet. Do not wait for it.

When it does, both `public/brand/cup.svg` and `components/brand/paths.ts` need the same
paths — you flagged this as the one place the swap isn't automatic. Add a short comment at
the top of each file naming the other, so whoever does the swap doesn't miss the second.

---

## Part F — Verification

Same rigour as 3A. Using Chrome DevTools MCP:

1. Full-page screenshots of **both** new pages at 375px, 768px, 1440px
2. The three new drawings in all three contexts: hero at opacity, plate at full size, glyph
   at 64px
3. **Re-verify the Butterfly Pea colour shift at all four progress points** with the new
   glass and re-derived clip path. The liquid must stay inside the outline at every stop.
4. Navigate between all three tea pages and confirm the 400+200 wash behaves on each
5. Keyboard sweep of both new pages — every focus stop, size selectors, WhatsApp links for
   both sizes on both products
6. Reduced motion on both new pages
7. Console, verbatim
8. Lighthouse mobile on both new pages, plus a throttled trace for LCP and CLS
9. `tsc`, ESLint, `next build`
10. Grep for banned phrases and health-claim vocabulary across the whole tree

---

## Checkpoint 3B

Show me:
- Every screenshot, labelled
- Path counts for each traced drawing
- Explicit confirmation the liquid clip path aligns with the new glass at all four stops
- Whether any drawing fails at 8% opacity or 64px
- Console, Lighthouse, trace figures
- What Sleeping Beauty is missing without its ingredient list, and how visible that is
- Any decision this prompt and `CLAUDE.md` didn't cover

Commit. Stage 4 not started.
