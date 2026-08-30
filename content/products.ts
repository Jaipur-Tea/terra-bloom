/* ---------------------------------------------------------------------------
   Terra Bloom — canonical product data.

   Source documents disagree on every weight and price (packaging labels read
   20g / 50g; the Instagram collection post reads 10g and 30g at different
   prices; MRP is blank on all labels). Nothing here is guessed. Anything the
   owner has not confirmed is PENDING and renders as an em dash.

   See CLAUDE.md §4.
--------------------------------------------------------------------------- */

export const PENDING = "—" as const;
export type Pending = typeof PENDING;

export const WHATSAPP_PRIMARY = "919413238457";
export const WHATSAPP_SECONDARY = "919571095840";

export const INSTAGRAM_HANDLE = "@terrabloom_jaipur";
export const INSTAGRAM_URL = "https://www.instagram.com/terrabloom_jaipur/";

export const BUSINESS_ADDRESS_LINES = [
  "A 32, Bhan Nagar",
  "Queen's Road",
  "Jaipur 302021",
] as const;

export type Accent = "rose" | "cream" | "lavender";

/** A purchasable size. `weight` and `price` stay PENDING until confirmed. */
export type ProductSize = {
  /** Stable id used in the WhatsApp message and the selector. */
  id: string;
  /** Human label shown in the selector. */
  label: string;
  weight: string | Pending;
  price: string | Pending;
};

export type TastingNotes = {
  flavour: string | Pending;
  aroma: string | Pending;
  body: string | Pending;
  liquor: string | Pending;
};

export type Brewing = {
  temperature: string | Pending;
  quantity: string | Pending;
  steepTime: string | Pending;
  resteep: string | Pending;
};

export type Ingredient = {
  name: string;
  /** Filename in /public/botanical, without extension. */
  art: string;
  note: string;
};

export type Product = {
  slug: string;
  name: string;
  /** Short form for nav, cards and breadcrumbs. */
  shortName: string;
  accent: Accent;
  /** One line, sensory, used under the hero title. */
  tagline: string;
  /** Prose introduction, max 68ch measure. */
  intro: string[];
  ingredients: Ingredient[] | Pending;
  tastingNotes: TastingNotes;
  brewing: Brewing | Pending;
  sizes: ProductSize[];
  caffeineFree: boolean;
};

/**
 * Both source documents describe exactly two sizes, but disagree on what the
 * two are (20g/50g vs 10g/30g). We render two sizes with neutral labels and a
 * PENDING weight rather than pick a side. Flagged for the owner.
 */
const TWO_PENDING_SIZES: ProductSize[] = [
  { id: "small", label: "Small pouch", weight: PENDING, price: PENDING },
  { id: "large", label: "Large pouch", weight: PENDING, price: PENDING },
];

export const products: Product[] = [
  {
    slug: "butterfly-pea",
    name: "Butterfly Pea Flower Tea",
    shortName: "Butterfly Pea",
    accent: "lavender",
    tagline: "Deep blue-violet in the pot. Pink the moment lemon meets it.",
    intro: [
      "Butterfly pea is a climbing vine, and the part that goes into the pot is the flower alone — whole, dried, still holding its shape.",
      "Steeped, it gives up a colour that looks closer to ink than to tea. Add a squeeze of lemon and the whole cup turns, blue to violet to pink, in a few seconds. It is a change in acidity, and it is the reason most people meet this flower in the first place.",
    ],
    ingredients: PENDING,
    tastingNotes: {
      flavour: "Mild and clean, faintly woody, closer to a light green tea than to a herbal blend.",
      aroma: "Soft, earthy, a little like hay.",
      body: "Light.",
      liquor: "Deep blue-violet, turning pink with lemon.",
    },
    brewing: PENDING,
    sizes: TWO_PENDING_SIZES.map((s) => ({ ...s })),
    caffeineFree: true,
  },
  {
    slug: "sleeping-beauty",
    name: "Sleeping Beauty Mixed Herbs Tea",
    shortName: "Sleeping Beauty",
    accent: "rose",
    tagline: "Chamomile, rose petals, lavender and lemon balm. An evening cup.",
    intro: [
      "A blend built around chamomile, with rose petals, lavender and lemon balm worked through it.",
      "It is the cup we drink late, after the kitchen is quiet. Floral at the front, with the dry herbal edge lavender always brings, and a thin citrus note from the lemon balm underneath.",
    ],
    ingredients: PENDING,
    tastingNotes: {
      flavour: "Floral and honeyed, with a dry lavender edge and a thin lemon note beneath.",
      aroma: "Rose and lavender first, chamomile behind them.",
      body: "Light to medium.",
      liquor: "Pale gold, faintly pink.",
    },
    brewing: PENDING,
    sizes: TWO_PENDING_SIZES.map((s) => ({ ...s })),
    caffeineFree: true,
  },
  {
    slug: "premium-chamomile",
    name: "Premium Chamomile Tea",
    shortName: "Premium Chamomile",
    accent: "cream",
    tagline: "Whole flower pods, single origin. No dust, no stems.",
    intro: [
      "Chamomile on its own, and nothing else in the pouch.",
      "These are whole flower pods rather than the broken heads and stem fragments that fill most tea bags. You can see the shape of each one before it goes into the water, and the cup that comes out is rounder and sweeter for it.",
    ],
    ingredients: PENDING,
    tastingNotes: {
      flavour: "Sweet and apple-like, with a light honeyed finish.",
      aroma: "Warm, hay-like, distinctly apple.",
      body: "Medium.",
      liquor: "Clear golden yellow.",
    },
    brewing: PENDING,
    sizes: TWO_PENDING_SIZES.map((s) => ({ ...s })),
    caffeineFree: true,
  },
];

export const accentVar: Record<Accent, string> = {
  rose: "var(--color-tb-rose)",
  cream: "var(--color-tb-cream)",
  lavender: "var(--color-tb-lavender)",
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
