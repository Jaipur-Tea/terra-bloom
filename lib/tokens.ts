/** The seven brand colours and the seven type steps, as data, so the design
 *  system page and any contrast check read from one place. CLAUDE.md §3. */

export const colorTokens = [
  { name: "--tb-paper", hex: "#FAF7F0", role: "Page background, warm off-white" },
  { name: "--tb-ink", hex: "#1C1C1A", role: "Line art, body text" },
  { name: "--tb-maroon", hex: "#6B1F35", role: "Wordmark, headings, primary CTA" },
  { name: "--tb-gold", hex: "#C4A052", role: "Hairline rules, filigree, dividers" },
  { name: "--tb-lavender", hex: "#C7C0F0", role: "Butterfly Pea accent" },
  { name: "--tb-cream", hex: "#F5EFE3", role: "Premium Chamomile accent" },
  { name: "--tb-rose", hex: "#E8C4C8", role: "Sleeping Beauty accent" },
] as const;

export const typeSteps = [
  { cls: "text-xs", rem: 0.875, family: "body", use: "Labels, eyebrows, price table (small caps)" },
  { cls: "text-base", rem: 1, family: "body", use: "Body copy" },
  { cls: "text-lg", rem: 1.25, family: "body", use: "Lede, product tagline" },
  { cls: "text-xl", rem: 1.75, family: "display", use: "Smallest display size (28px)" },
  { cls: "text-2xl", rem: 2.5, family: "display", use: "Section headings" },
  { cls: "text-3xl", rem: 3.75, family: "display", use: "Page headings" },
  { cls: "text-4xl", rem: 5.5, family: "display", use: "Hero" },
] as const;
