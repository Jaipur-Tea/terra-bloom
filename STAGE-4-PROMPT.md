# Stage 4 — Home and the remaining pages

`CLAUDE.md` governs. Stage 3 is approved and committed at `f6a7f88`.

Seven pages in this stage: Home, Shop, Story, Brewing, Contact, and three legal pages. The
tea pages set the standard — the same restraint, the same rhythm, the same emptiness.

**Order:** Home first, alone, then stop at Checkpoint 4A. The rest after I approve it.

---

## Part A — Home

The home page is the title page of a book. It is the one page where **centred composition
is correct** — the tea pages are asymmetric and editorial; this one is formal and still.

### 1 — Hero

Full viewport, `100svh`. Paper background with a very soft radial warmth behind the centre.
No accent colour: home belongs to the brand, not to any one tea.

Centred stack:
- The cup mark at 120px, `--tb-maroon`, stroke-drawing on load via `<DrawSVG>` with
  `sessionKey="cup-home"`. This is the site's opening gesture — give it the full 1400ms and
  let it finish before anything else moves.
- The wordmark `TERRA BLOOM` — Cormorant 300, 5.5rem desktop / 3.75rem at 768 / 2.5rem at
  375, letter-spacing `0.18em`, `--tb-maroon`. Wide tracking is what makes this read as a
  mark rather than a heading. Fades up 16px, 400ms, beginning 200ms after the cup finishes.
- Gold hairline, 80px
- `Botanical teas and herbal infusions` — Lora, 0.875rem, small caps, letter-spacing
  `0.16em`, ink at 70%
- Below, with 4rem separation: a single line in Cormorant italic 300 at 1.75rem —
  `Thoughtfully curated teas for everyday wellness.`
- One CTA, 3rem below: `See the collection`, gold underline-wipe link style, not a button.
  A solid button here would be too loud for a page this quiet.

The looping scroll cue from the tea pages, same behaviour.

### 2 — The four pillars

Paper. Four columns desktop, 2×2 at 768, stacked at 375.

Each: a small line glyph in a 56px circle outlined 1px gold, then the label in Lora small
caps 0.75rem letter-spacing `0.16em`. Labels exactly: `Antioxidants-rich` · `Relaxing` ·
`Caffeine-free` · `Microplastics-free`.

Glyphs draw themselves on scroll entry via `<DrawSVG>`, staggered 120ms. Create these as
new files in `/public/botanical/glyphs/` — `leaf`, `bloom`, `cup`, `drop`. Keep them
severe and simple; they sit at 24px inside the circle and anything intricate turns to mud.

Nothing else in this section. No headings, no explanatory copy. Four marks, four words.

### 3 — The collection

Paper, preceded by a gold rule with a centred sprig glyph.

Heading, Cormorant 300 2.5rem, centred: `Three teas`

Three cards in a row, stacked on mobile. Each card:
- Background: that tea's accent at 30%
- The tea's glyph at 64px, centred, `--tb-ink`
- Name, Cormorant 500 1.75rem, `--tb-maroon`
- Its one-line sensory descriptor, Lora 0.9375rem
- `From ₹150` — Lora small caps 0.75rem, ink at 70%, computed from the 10g price, never
  hardcoded
- Gold underline-wipe link: `Read more`

Whole card is the click target. Hover: accent deepens to 50% over 240ms, card rises 2px.
Cards are equal height regardless of copy length.

### 4 — The ritual

Accent-neutral: paper with a warm tint.

Heading, Cormorant 300 2.5rem, centred: `How to brew`

Three steps in a row (stacked on mobile): **Measure · Steep · Pour**. Each has a number in
Cormorant 300 at 3.75rem in gold at 40% opacity, a label in Cormorant 500 1.75rem, and two
sentences of Lora at 0.9375rem.

A horizontal `divider-sprig` runs between each pair on desktop, drawing itself left to
right on scroll entry, staggered so it reads as a sequence: step 1 reveals, sprig draws,
step 2 reveals, sprig draws, step 3 reveals. On mobile drop the sprigs and stack.

**Do not pin this section.** Butterfly Pea's pinned colour shift is the site's one held
moment and repeating the device would spend its impact. A staggered reveal is enough.

Copy must be general — the specific temperatures and times live on the product pages and
the Brewing page. Do not duplicate numbers here.

### 5 — Whole flowers, not dust

Paper. This section carries the actual argument for the product, so it gets the most words
on the page — but "most" still means short.

Heading, Cormorant 300 2.5rem: `Whole flowers, not dust`

Two columns on desktop, stacked on mobile:
- **Left:** the chamomile specimen drawing at full opacity in `--tb-ink`, with the caption
  `What we sell` in Lora small caps beneath.
- **Right:** an abstract mark representing bagged tea — a scatter of small irregular
  fragments, drawn in the same single-weight line style, no more than 30 marks. Create as
  `/public/botanical/objects/fragments.svg`. Caption: `What fills a tea bag`.

Below, spanning both columns, three or four sentences of Lora at 1.125rem making the case:
whole dried flower heads keep their aromatic oils; the broken fragments and dust that fill
bags have lost most of theirs by the time they reach you; and a loose infusion means there
is no bag between the flower and the water.

**Constraints on this copy.** You may state that many commercial tea bags are made with
plastic polymers and that Terra Bloom's infusions involve no bag at all. You may not claim
or imply any health consequence of that — no reference to what plastic does in the body,
no "toxin", no "harmful". The argument is about flavour, aroma, and what is physically in
the packet. Never use the phrase "loose leaf".

### 6 — Instagram

Paper, quiet, small.

You have no Instagram API access and no images. **Do not build a fake grid or use
placeholder tiles.** Render an honest invitation: the cup mark small, one line in Cormorant
italic — `More from the boutique` — and a gold underline-wipe link to
`https://instagram.com/terrabloom_jaipur` reading `@terrabloom_jaipur`, opening in a new
tab with `rel="noopener noreferrer"`.

If a real feed is wired up later it replaces this block. Note that in your summary.

---

## Part B — The remaining pages

Only after Checkpoint 4A.

### Shop — `/shop`
The simplest page on the site. A short heading, one line of introduction, and the same
three cards from the home collection section — extract that into a shared component rather
than duplicating it. Nothing else. No filters, no sorting, no categories: there are three
products.

### Story — `/story`
**The owner has not supplied this copy.** Write a draft of 150–200 words from what you know
— Jaipur, a small boutique, three teas, whole flowers, the rename from an earlier name is
*not* to be mentioned — and mark it unmistakably in your summary as placeholder awaiting
the owner's own words. Do not invent founding dates, family history, sourcing
relationships, farms, or people. Do not invent a founder's name.

Layout: a narrow single column, 60ch, Cormorant 300 heading, Lora 1.125rem body with
generous paragraph spacing, one botanical specimen at low opacity bleeding off an edge.
Quiet and text-led.

### Brewing — `/brewing`
The general guide. Water, quantity, time, covering, re-steeping — as principles rather than
per-product numbers. Then a table of the three products' specifics, pulled from
`products.ts`, never retyped. Any `PENDING` field omits its cell gracefully.

Include the covered-cup point properly here: an uncovered steep lets the aromatic oils
evaporate and gives a flatter cup. It is the most useful thing on the page.

### Contact — `/contact`
No form — you have no backend and no email service. Both WhatsApp numbers as `wa.me`
links, formatted `+91 94132 38457` and `+91 95710 95840`, Instagram, and the address
`A 32, Bhan Nagar, Queen's Road, Jaipur 302021`.

Opening hours are unknown: **omit the field entirely**, do not invent hours, and flag it in
your summary as something the owner should supply.

### Legal — `/privacy`, `/terms`, `/shipping`

**Read this carefully. These pages state binding commitments to customers and you do not
have the information to write them.**

Build the page structure and headings. Under each heading where a real policy is required —
delivery areas, delivery times, shipping charges, returns window, refund conditions,
cancellation, damaged-goods handling, governing jurisdiction — insert a clearly visible
block reading `[POLICY REQUIRED — owner to supply]` styled so it is impossible to miss and
impossible to mistake for finished copy.

**Do not invent a single term.** No delivery windows, no return periods, no refund
conditions, no charges. Not as an example, not as a sensible default, not "typically".

Privacy is the one you can mostly complete truthfully, because the site's actual data
behaviour is knowable: it is a static site with no forms, no accounts, no analytics, and no
cookies; orders happen in WhatsApp, outside the site. Write that plainly and accurately.
Still leave a marked gap for the business's contact address for privacy enquiries.

List every marked gap in your summary as a numbered checklist the owner can work through.

---

## Part C — Motion

Nothing new. The home hero cup draw, `<Reveal>` throughout, glyph and sprig line-drawing,
hover states, the scroll cue. SplitText on the home wordmark and section headings only.

No pinning anywhere in this stage.

---

## Part D — Verification

1. Full-page screenshots of every new page at 375px and 1440px
2. Reduced motion on Home at both sizes
3. Keyboard sweep of Home and Contact — every focus stop, every ring
4. Verify every external link opens in a new tab with `rel="noopener noreferrer"`
5. Verify every internal link resolves — no 404s remain anywhere in the header or footer
6. Console, verbatim
7. Lighthouse mobile on Home, production build, all four categories against the floor
8. Throttled trace for LCP and CLS on Home
9. `tsc`, ESLint, `next build`
10. Grep the whole tree for banned phrases, health-claim vocabulary, and any invented policy
    language on the legal pages

---

## Checkpoint 4A — Home only

Stop after Part A. Show me the screenshots, console, Lighthouse, and any decision this
prompt didn't cover. Commit. Do not begin Part B until I say so.

## Checkpoint 4B — after the rest

Everything above, plus the numbered checklist of every `[POLICY REQUIRED]` gap and every
placeholder awaiting the owner.
