# Audit — security, robustness, and correctness

`CLAUDE.md` governs. This is not a feature stage. Nothing new gets built.

You are auditing the Terra Bloom codebase adversarially: assume something is wrong and go
looking for it, in code you wrote and trust.

---

## Rules of engagement — read fully before starting

**1. Report before you fix.** Work through every part below, collect findings, and present
the triage table at Checkpoint A. Do not fix anything until I approve the list. A fix
applied before triage is a change I did not authorise and cannot evaluate.

**2. Do not manufacture findings.** This is a static site with no backend, no
authentication, no forms, no payment handling, and no user-supplied input. The realistic
attack surface is small. **"No issue found" is a correct and expected result for most
sections.** Padding the report with theoretical risks that do not apply to this
architecture wastes my time and hides the real findings. If a section is clean, say so in
one line and move on.

**3. Severity, honestly assessed:**
- **Critical** — exploitable by a remote visitor today, or leaks a secret
- **High** — breaks the site for a real class of user, or becomes exploitable on deploy
- **Medium** — a genuine bug with a visible or measurable effect
- **Low** — robustness, hygiene, or a latent issue with no current impact
- **Note** — an observation, not a defect

Do not inflate. A missing security header on an undeployed static site is Low, not High.
If you are unsure between two levels, choose the lower and say why.

**4. No refactoring.** You are not improving architecture, renaming things, reorganising
files, or modernising patterns. Fix defects only. If you believe something needs
restructuring, write it in the report as a Note and leave it alone.

**5. Verify every finding before reporting it.** Reproduce it. A finding you inferred from
reading code but did not observe must be labelled `UNVERIFIED` and say what stopped you
confirming it.

---

## Part A — Dependencies and supply chain

1. `npm audit`. Report every finding with its severity, the package, whether it is a direct
   or transitive dependency, and whether the vulnerable code path is actually reachable
   from this site. A vulnerability in a dev-only tool that never ships is not the same as
   one in runtime code — say which.
2. `npm outdated`. Identify anything materially behind, especially Next.js.
3. Check the installed Next.js version against known advisories for that release line.
4. List every direct dependency with its weekly download count and last publish date. Flag
   anything unmaintained, or any package you do not recognise as one we deliberately
   installed. Confirm nothing was added that is not in `CLAUDE.md` §2's approved list.
5. Confirm `package-lock.json` is committed and consistent with `package.json`.

Do not upgrade anything yet. Report only.

---

## Part B — Injection surface

This is the part most likely to produce a real finding. Be thorough here.

**1. The `Specimen` component.** It reads SVG files from disk by name and inlines them into
the DOM. Examine this closely:
- Is the `name` prop constrained to a known set, or could any string reach the filesystem
  read? Test `../`, absolute paths, null bytes, and a name with a URL-encoded traversal.
- Is the file content inserted via `dangerouslySetInnerHTML` or equivalent? If so, what
  guarantees the SVG contains no `<script>`, no `onload`, no `<foreignObject>`, no
  `xlink:href="javascript:"`?
- Today all SVGs are authored by us and committed to the repo, so the practical risk is
  low. State that plainly. But answer: what would have to change for it to become
  exploitable, and is there a cheap constraint that closes it permanently?

**2. Every other use of `dangerouslySetInnerHTML`** in the codebase. Grep for it. For each,
state the data source and whether it can ever be attacker-influenced.

**3. WhatsApp URL construction.** Product names and sizes are interpolated into `wa.me`
URLs. Confirm `encodeURIComponent` wraps the whole message, and test with a product name
containing `&`, `#`, `?`, a newline, and a Unicode emoji. Confirm no user-controlled value
reaches the phone number segment.

**4. All external links.** Confirm every one carries `rel="noopener noreferrer"` and that
none are constructed from data rather than being literal constants.

**5. Any `eval`, `new Function`, `innerHTML`, `document.write`, or dynamic `import()` with
a computed path.** Grep and report.

---

## Part C — Secrets and repository hygiene

1. Grep the working tree for API keys, tokens, passwords, `.env` contents, and private
   URLs. Include file types you might skip: `.json`, `.md`, `.svg`, config files.
2. **Search the git history, not just the current tree** — `git log -p` for anything
   secret-shaped that was committed and later removed. A deleted secret is still in the
   history.
3. Confirm `.gitignore` covers `node_modules`, `.next`, `.env*`, and editor directories.
4. Confirm `/reference` — the source rasters — is genuinely not served. Verify by
   requesting a file from it against the running server, not by reading config.
5. Confirm no raster file exists anywhere under `/public`.
6. Check every file in `/public` is something we intended to ship.

---

## Part D — Headers and deployment posture

The site is not deployed yet, so everything here is preparation. Severity accordingly.

1. Propose a `next.config` headers block covering: `Content-Security-Policy`,
   `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`,
   `X-Frame-Options` or CSP `frame-ancestors`, and `Permissions-Policy`.
2. **The CSP is the one that needs real care.** This site uses inline SVG, Google Fonts
   self-hosted at build, and GSAP. Draft a policy and then *verify it against the running
   site* — a CSP that blocks your own fonts or breaks the colour shift is worse than none.
   Report what each directive is protecting against and what it costs.
3. Confirm no page needs `unsafe-inline` for scripts. If one does, say which and why.
4. Check `next.config` for anything permissive that was added for convenience —
   `ignoreBuildErrors`, `ignoreDuringBuilds`, remote image patterns, redirects.

Propose, do not apply. I want to see the CSP before it lands.

---

## Part E — Client-side robustness

1. **Memory leaks.** Navigate between all 13 routes repeatedly and check that ScrollTrigger
   instances, event listeners, `requestAnimationFrame` loops, and the Lenis instance do not
   accumulate. Report counts before and after 20 navigations.
2. **The pinned colour shift.** Navigate away mid-pin, then back. Navigate away mid-scroll.
   Resize the window while pinned. Reload while pinned and scrolled. Report anything that
   leaves the page in a broken state.
3. **Rapid navigation.** Click between tea pages faster than the 600ms wash completes,
   repeatedly. Confirm no overlay is orphaned in the DOM and pointer events are never
   blocked.
4. **Back and forward buttons** across the pinned page and the wash.
5. **Reduced motion toggled mid-session** — does anything break or leave residue?
6. Confirm there is a working 404 page and that it uses the site's design, not Next's
   default.
7. Confirm there is an error boundary. If a component throws, what does the visitor see?

---

## Part F — Data and edge cases

1. **Every `PENDING` path.** Temporarily set each price, weight, ingredient list, and
   brewing field to `PENDING` in turn and confirm the page degrades gracefully with no
   empty headings, no orphaned dividers, no `undefined` rendered. Restore afterwards and
   confirm the tree is clean.
2. **Long strings.** Test a product name at three times its current length, a tasting note
   at five times, and a 400-character intro. Report every overflow, clip, or layout break.
3. **Missing asset.** Rename an SVG the page depends on and confirm the failure is graceful
   rather than a crash or a blank section.
4. **Zero and malformed prices** — negative, zero, a string where a number is expected.
5. Confirm prices are computed from `products.ts` everywhere and hardcoded nowhere. Grep
   for `150`, `180`, `400`, `500` in components.

---

## Part G — Cross-browser

**Everything in this project has been verified in Chromium only.** This is the largest
untested surface in the codebase and I expect real findings here.

The specific features most likely to differ:
- `backdrop-filter` on the scrolled header, and the containing-block behaviour that already
  bit us once
- `100svh` in the hero
- Scroll-linked animation of CSS custom properties — Safari's handling of animated custom
  properties differs from Chromium's, and this drives the entire colour shift
- The Web Animations API usage in `AccentWash`
- `getTotalLength()` and `stroke-dasharray` drawing
- Lenis smooth scroll against iOS momentum scrolling
- Focus ring rendering

If you can drive a non-Chromium browser, do so and report. If you cannot, say so plainly —
do not guess at behaviour you have not observed. Instead, produce a precise manual test
checklist I can run on an iPhone and in Firefox: what to open, what to do, and what correct
looks like. Keep it to things a non-developer can check.

---

## Part H — Accessibility, whole site

Lighthouse scores 100 but only audits what it can automate.

1. Keyboard-traverse all 13 routes. Any trap, any invisible focus, any illogical order.
2. Confirm heading hierarchy is sequential on every page — no skipped levels.
3. Confirm every image and decorative SVG is either labelled or correctly hidden from
   assistive technology. Decorative botanicals must be `aria-hidden`.
4. Confirm the pinned colour-shift section is comprehensible without sight and without
   scroll — what does a screen reader encounter?
5. Confirm the size selector announces its state correctly, and that changing size
   announces the new price.
6. Re-verify contrast across every accent background, including the cream page where it was
   marginal.
7. Confirm the skip link works and is visible on focus.

---

## Part I — Carried forward

Resolve or re-assess the three items logged in earlier stages:
1. `LegacyJavaScript`, ~14.4 kB of unnecessary transpilation
2. The `ForcedReflow`, likely `getTotalLength()` in `DrawSVG`
3. The CLS regression from 0.00 to 0.01 introduced in Stage 4, suspected to be SplitText
   resolving after `document.fonts.ready`

For each: confirm the diagnosis, or correct it, and propose a fix with its cost.

---

## Part J — What I did not ask about

After all of the above, spend real effort on this: **what is wrong with this codebase that
this prompt did not think to ask?**

You have written every line. You know where you were tired, where you guessed, where you
left something you meant to return to, and where a fix was applied without full
understanding of why the bug occurred. Name those places.

This section is not optional and "nothing" is not an acceptable answer.

---

## Checkpoint A — the triage report

Present:

- One table: finding, part, severity, verified or `UNVERIFIED`, one-line description
- Sections that came back clean, listed in one line each
- The proposed CSP in full, with commentary
- The manual browser test checklist, if you could not drive non-Chromium browsers
- Part J, in full

**Then stop.** I will approve which findings to fix and in what order.

---

## Checkpoint B — after fixes

For each approved fix: what changed, and the verification that it worked — reproduced the
failure first, applied the fix, confirmed the failure is gone. Then the full check suite:
`tsc`, ESLint, `next build`, Lighthouse on three representative pages, throttled trace,
console verbatim, and the content greps.

Report any finding you chose not to fix and why. Commit at each checkpoint.
