/* ---------------------------------------------------------------------------
   Terra Bloom — canonical product data.

   IMPORTANT: there is no Camellia sinensis anywhere in the range, and no
   leaves of any kind. The collective noun is "herbal infusion" or "tisane";
   individually they are dried flowers and herbs.

   Banned in copy: "tea leaves" and "loose leaf" (CLAUDE.md §3). Both
   contradict the caffeine-free claim, which is the point of the range. The
   case against tea bags is made as whole flower heads versus broken fragments
   and dust — never as leaf format.

   Anything the owner has not confirmed is PENDING and renders as an em dash.
   See CLAUDE.md §4.
--------------------------------------------------------------------------- */

export const PENDING = "—" as const;
export type Pending = typeof PENDING;

export const WHATSAPP_PRIMARY = "919413238457";
export const WHATSAPP_SECONDARY = "919571095840";

/** Display form for the numbers above. Kept beside them so they cannot drift. */
export const WHATSAPP_NUMBERS = [
  { digits: WHATSAPP_PRIMARY, display: "+91 94132 38457" },
  { digits: WHATSAPP_SECONDARY, display: "+91 95710 95840" },
] as const;

export const INSTAGRAM_HANDLE = "@terrabloom_jaipur";
export const INSTAGRAM_URL = "https://www.instagram.com/terrabloom_jaipur/";

export const BUSINESS_ADDRESS_LINES = [
  "A 32, Bhan Nagar",
  "Queen's Road",
  "Jaipur 302021",
] as const;

export const CURRENCY_SYMBOL = "₹";

export type Accent = "rose" | "cream" | "lavender";

/** A purchasable size. Price is an integer in INR; the symbol is applied at
 *  render, never baked into the stored value. */
export type ProductSize = {
  /** Stable id, used in the selector and the WhatsApp message. */
  id: string;
  /** Human label shown in the selector. */
  label: string;
  grams: number;
  price: number | Pending;
};

export type TastingNotes = {
  flavour: string | Pending;
  aroma: string | Pending;
  body: string | Pending;
  liquor: string | Pending;
};

export type Brewing = {
  waterTempC: number;
  /** How the temperature is described on the card. */
  waterTempLabel: string;
  quantity: string;
  steepMinutes: string;
  /** True when the cup should be kept covered while it steeps. The brew card
   *  explains why: covering holds in the aromatic oils that otherwise
   *  evaporate, and an uncovered steep gives a flatter, thinner cup. */
  covered: boolean;
  resteep: string;
  note?: string;
};

export type Product = {
  slug: string;
  name: string;
  /** Short form for nav, cards and breadcrumbs. */
  shortName: string;
  accent: Accent;
  /** One line, sensory, sits under the hero title. */
  tagline: string;
  /** Prose introduction, rendered at a 68ch measure. */
  intro: string[];
  /** One sentence set large between the introduction and the tasting notes.
   *  Only where a page needs the weight — not a fixture of the template. */
  pullQuote?: string;
  /** Dried flowers and herbs. PENDING until the owner confirms the blend. */
  ingredients: string[] | Pending;
  tastingNotes: TastingNotes;
  brewing: Brewing | Pending;
  sizes: ProductSize[];
  caffeineFree: boolean;
};

export const products: Product[] = [
  {
    slug: "butterfly-pea",
    name: "Butterfly Pea Flower Tea",
    shortName: "Butterfly Pea",
    accent: "lavender",
    tagline: "Deep blue-violet in the pot. Pink the moment lemon meets it.",
    intro: [
      "Butterfly pea is a climbing vine, and only the flower goes into the pot — whole, dried, still holding its shape.",
      "Steeped, it gives up a colour closer to ink than to anything else you are likely to pour. Add a squeeze of lemon and the cup turns, blue to violet to pink, in a few seconds. That is a change in acidity, and it is the reason most people meet this flower in the first place.",
      "The taste barely registers: mild, faintly earthy, a little grassy. That is the point of it. It asks nothing of the cup, so it takes lemon or honey without argument and sits under other flowers without covering them. You drink this one for how it looks and for how little it imposes.",
    ],
    ingredients: ["Dried butterfly pea flowers (Clitoria ternatea)"],
    // Two to five words each. These are labels on a plate, not prose — the
    // sensory writing lives in `intro`.
    //
    // PROVISIONAL. Written from botanical consensus, not from a cupping of
    // this batch. Awaiting verification against an actual tasting before
    // launch — see the pending list in the session summary.
    tastingNotes: {
      flavour: "Mild, faintly earthy",
      aroma: "Delicate, almost neutral",
      body: "Light and clean",
      liquor: "Deep indigo blue",
    },
    brewing: {
      waterTempC: 100,
      waterTempLabel: "Full rolling boil",
      quantity: "1–2 teaspoons (about 8–10 flowers) per 240 ml",
      steepMinutes: "5",
      covered: true,
      resteep: "Up to three times before the flavour fades.",
      note: "Steep closer to 10 minutes for a deeper, more saturated blue.",
    },
    sizes: [
      { id: "10g", label: "10 g", grams: 10, price: 150 },
      { id: "30g", label: "30 g", grams: 30, price: 400 },
    ],
    caffeineFree: true,
  },
  {
    slug: "sleeping-beauty",
    name: "Sleeping Beauty Mixed Herbs Tea",
    shortName: "Sleeping Beauty",
    accent: "rose",
    tagline:
      "Rose and chamomile at the front, a dry green note underneath, and a finish that goes on.",
    intro: [
      // Names no ingredient and gives no count: the blend is PENDING until the
      // owner confirms it. Do not reintroduce either before `ingredients` is set.
      "Every other pouch in this range holds a single flower. This one is a blend, and the balance inside it is the product — each part there to round off another, so the cup never turns sweet or thin.",
      "It is the cup we make late, after the kitchen is quiet. Floral at the front, rounder in the middle than any single flower on its own, and it finishes long. Several things in one cup, and none of them shouting over the others.",
    ],
    /** Sits where the composition plate would be. This page is the only one
     *  with a hole in it, and this is a real fact rather than filler. */
    pullQuote:
      "The only blend in the range. Everything else here is one flower, on its own.",
    // Multi-herb blend; the owner is confirming the exact composition.
    ingredients: PENDING,
    // PROVISIONAL, and doubly so: these assume a chamomile-and-rose-led
    // blend. If the confirmed ingredient list contradicts that, they are
    // rewritten. Awaiting verification against an actual cupping.
    tastingNotes: {
      flavour: "Floral, soft, honeyed",
      aroma: "Rose and warm chamomile",
      body: "Round and soothing",
      liquor: "Warm rose-amber",
    },
    brewing: {
      waterTempC: 95,
      waterTempLabel: "Just off the boil",
      quantity: "2–3 teaspoons per 240 ml",
      steepMinutes: "5–7",
      covered: true,
      resteep: "Once, lighter.",
    },
    sizes: [
      { id: "10g", label: "10 g", grams: 10, price: 180 },
      { id: "30g", label: "30 g", grams: 30, price: 500 },
    ],
    caffeineFree: true,
  },
  {
    slug: "premium-chamomile",
    name: "Premium Chamomile Tea",
    shortName: "Premium Chamomile",
    accent: "cream",
    tagline: "Whole flower heads, single origin. No dust, no stems.",
    intro: [
      "Chamomile on its own, and nothing else in the pouch.",
      "These are whole flower heads rather than the broken fragments and stem dust that fill most tea bags. You can see the shape of each one before it goes into the water, and the cup that comes out is rounder and sweeter for it.",
    ],
    ingredients: ["Whole dried chamomile flower heads"],
    // PROVISIONAL. Written from botanical consensus, not from a cupping of
    // this batch. Awaiting verification against an actual tasting.
    tastingNotes: {
      flavour: "Soft apple and honey",
      aroma: "Sweet hay, warm apple",
      body: "Light, round, gently sweet",
      liquor: "Clear pale gold",
    },
    brewing: {
      waterTempC: 100,
      waterTempLabel: "Full rolling boil",
      quantity: "2 heaped teaspoons (about 3 g) per 240 ml",
      steepMinutes: "5–7",
      covered: true,
      resteep: "Once. The second cup is lighter and gentler — steep 6–8 minutes.",
    },
    sizes: [
      { id: "10g", label: "10 g", grams: 10, price: 150 },
      { id: "30g", label: "30 g", grams: 30, price: 400 },
    ],
    caffeineFree: true,
  },
];

export const accentVar: Record<Accent, string> = {
  rose: "var(--color-tb-rose)",
  cream: "var(--color-tb-cream)",
  lavender: "var(--color-tb-lavender)",
};

/** Glyph per product slug, shared across collection and sibling cards. */
export const PRODUCT_GLYPH: Record<string, string> = {
  "butterfly-pea": "butterfly-pea",
  "premium-chamomile": "chamomile",
  "sleeping-beauty": "sleeping-beauty",
};

/** Liquor colour swatch and default steep parameters per slug. */
export const PRODUCT_LIQUOR_SWATCH: Record<
  string,
  { hex: string; label: string; steepShort: string; defaultSteepSeconds: number }
> = {
  "butterfly-pea": {
    hex: "#2E2A6B",
    label: "Deep indigo",
    steepShort: "5 min · 100°C",
    defaultSteepSeconds: 300,
  },
  "sleeping-beauty": {
    hex: "#C48F5A",
    label: "Rose-amber",
    steepShort: "5–7 min · 95°C",
    defaultSteepSeconds: 360,
  },
  "premium-chamomile": {
    hex: "#D9B35F",
    label: "Pale gold",
    steepShort: "5–7 min · 100°C",
    defaultSteepSeconds: 360,
  },
};

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function otherProducts(slug: string): Product[] {
  return products.filter((p) => p.slug !== slug);
}

export function isPending(value: unknown): value is Pending {
  return value === PENDING;
}

/** Non-empty list, or null when there is nothing to render. Used so the
 *  composition section omits itself rather than showing an empty heading. */
export function ingredientList(product: Product): string[] | null {
  if (isPending(product.ingredients)) return null;
  return product.ingredients.length > 0 ? product.ingredients : null;
}

export function brewing(product: Product): Brewing | null {
  return isPending(product.brewing) ? null : product.brewing;
}

/** Guard against PENDING values when formatting brewing temperature/time. */
export function formatBrewWater(brew: Brewing): string | null {
  if (
    !brew.waterTempLabel ||
    isPending(brew.waterTempLabel) ||
    !Number.isFinite(brew.waterTempC) ||
    brew.waterTempC <= 0
  ) {
    return null;
  }
  return `${brew.waterTempLabel} · ${brew.waterTempC}°C`;
}

export function formatBrewSteep(brew: Brewing): string | null {
  if (!brew.steepMinutes || isPending(brew.steepMinutes)) {
    return null;
  }
  return `${brew.steepMinutes} minutes`;
}

function isValidPrice(price: unknown): price is number {
  return typeof price === "number" && Number.isFinite(price) && price > 0;
}

/** The lowest confirmed price across a product's sizes, for "From ₹150" on
 *  cards. Returns null when every size is still PENDING or invalid, so the
 *  caller can omit the line rather than print an em dash or bogus number. */
export function fromPrice(product: Product): string | null {
  const known = product.sizes.map((s) => s.price).filter(isValidPrice);
  if (known.length === 0) return null;
  return `${CURRENCY_SYMBOL}${Math.min(...known)}`;
}

/** Currency symbol applied here, not stored on the product. */
export function formatPrice(price: number | Pending): string {
  return isValidPrice(price) ? `${CURRENCY_SYMBOL}${price}` : PENDING;
}

/** Pre-filled WhatsApp deep link. CLAUDE.md §5. */
export function whatsappOrderHref(product: Product, size: ProductSize): string {
  const text = `Hi Terra Bloom, I'd like to order ${product.name} (${size.label}).`;
  return `https://wa.me/${WHATSAPP_PRIMARY}?text=${encodeURIComponent(text)}`;
}

export function whatsappHref(number: string, text?: string): string {
  return text
    ? `https://wa.me/${number}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${number}`;
}
