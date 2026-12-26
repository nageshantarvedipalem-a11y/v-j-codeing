import { PRODUCTS, STORE_CATEGORIES, inGroup, tidyName, type Product } from "./catalog";

/* The hero film runs three scenes; the headline changes with them. */
export const HERO_LINES: { lead: string; accent: string }[] = [
  { lead: "Worn like gold.", accent: "Light as a thread." },
  { lead: "Made for the", accent: "muhurtham." },
  { lead: "An heirloom,", accent: "without the weight." },
];

export const BRAND = {
  name: "VISWA",
  full: "Viswa Designers",
  tagline: "GOLDSHEET · 916 HALLMARK · SILVER",
  blurb:
    "24K goldsheet over a high-quality copper base — the weight of a feather, the look of an heirloom.",
  customers: "50,000+",
  ceo: "Deepti Virat",
  instagram: "https://www.instagram.com/viswadesigners",
  youtube: "https://youtube.com/@viswadesigners3089",
  phone: "+91 98765 43210",
  email: "care@viswadesigners.in",
  city: "Rajahmundry, Andhra Pradesh",
};

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Style the Set", href: "/#style-the-set" },
  { label: "Pick a Piece", href: "/#pick-a-piece" },
  { label: "The Rail", href: "/#the-rail" },
  { label: "The Muse", href: "/#the-muse" },
  { label: "Bridal", href: "/#bridal" },
  { label: "The Making", href: "/#the-making" },
  { label: "Offers", href: "/offers" },
];

export const TICKER = [
  ["STYLE THE SET", "Every collection, only what is in stock"],
  ["24K GOLDSHEET", "Pure gold sheet over a copper core"],
  ["THE RAIL", "Browse the full tray of gold"],
  ["BRIDAL", "Heirloom sets for the muhurtham"],
  ["CUSTOMISED", "Your old gold, redrawn as something new"],
  ["50,000+ WOMEN", "And every one of them came back"],
] as const;

/* ---------------------------------------------------------------
   Six Moods — the gopuram-arch collection windows
   --------------------------------------------------------------- */

export type Mood = {
  label: string;
  group: string;
  note: string;
  image: string;
};

const pick = (g: string, i = 0) => inGroup(g)[i] ?? PRODUCTS[0];

export const MOODS: Mood[] = [
  { label: "Bridal Vault", group: "harams", note: "For the muhurtham", image: pick("harams", 0).images[0] },
  { label: "Earrings & Buttalu", group: "earrings", note: "Kempu, pearl, emerald", image: pick("earrings", 3).images[0] },
  { label: "Necklaces & Chokers", group: "necklaces", note: "Nakshi and kundan", image: pick("necklaces", 1).images[0] },
  { label: "Surya Chandra", group: "hairpins", note: "For the plait", image: pick("hairpins", 0).images[0] },
  { label: "Chains & Malas", group: "chains", note: "Every single day", image: pick("chains", 2).images[0] },
  { label: "Black Beads", group: "blackbeads", note: "Nalla pusalu", image: pick("blackbeads", 0).images[0] },
];

/* ---------------------------------------------------------------
   Style the Set — one set per store category, in stock only.
   Built from the WooCommerce sync, so a category with nothing in stock
   drops out, and comes back (or a new one appears) on the next build.
   --------------------------------------------------------------- */

export type StoreSet = {
  id: string;
  name: string;
  occasion: string;
  cover: string;
  slugs: string[];
};

function buildSets(): StoreSet[] {
  const parents = new Set(STORE_CATEGORIES.map((c) => c.parent).filter(Boolean));
  // the store files the same thing under several parents ("Earrings" three
  // times, "Necklace"/"Necklaces"): one set per name
  const byKey = new Map<string, { names: string[]; ids: number[]; image: string | null; parent: boolean }>();
  for (const c of STORE_CATEGORIES) {
    const key = c.name.toLowerCase().replace(/[^a-z]/g, "").replace(/s$/, "");
    if (!key || key === "uncategorized") continue;
    const g = byKey.get(key) ?? { names: [], ids: [], image: null, parent: false };
    g.names.push(c.name);
    g.ids.push(c.id);
    g.image ??= c.image;
    g.parent ||= parents.has(c.id);
    byKey.set(key, g);
  }

  const sets = [...byKey.entries()].flatMap(([key, g]) => {
    const pieces = PRODUCTS.filter((p) => p.storeCategories?.some((id) => g.ids.includes(id)));
    if (!pieces.length) return [];
    // prefer the store's mixed-case spelling ("Black Beads" over "BLACK BEADS"),
    // and the fuller one ("Necklaces" over "Necklace")
    const mixed = g.names.filter((n) => n !== n.toUpperCase() && n !== n.toLowerCase());
    const name = tidyName(
      (mixed.length ? mixed : g.names).reduce((a, b) => (b.length > a.length ? b : a)),
    );
    return [
      {
        id: `set-${key}`,
        name,
        occasion: `${pieces.length} ${pieces.length === 1 ? "piece" : "pieces"} in stock`,
        cover: g.image ?? pieces[0].images[0],
        slugs: pieces.map((p) => p.slug),
        parent: g.parent,
      },
    ];
  });

  // specific categories first, biggest first; the umbrella ones (Gold Sheet
  // Jewellery, Silver Jewellery, Best Sellers) close the ring
  return sets
    .sort((a, b) => Number(a.parent) - Number(b.parent) || b.slugs.length - a.slugs.length)
    .map(({ id, name, occasion, cover, slugs }) => ({ id, name, occasion, cover, slugs }));
}

export const SETS: StoreSet[] = buildSets();

/* ---------------------------------------------------------------
   Pick a Piece — bold colour cards
   --------------------------------------------------------------- */

export type ColourCard = {
  product: Product;
  title: string;
  bg: string;
  fg: string;
};

const CARD_COLOURS = [
  { bg: "#0e5244", fg: "#f2dca4" }, // peacock
  { bg: "#c79a3e", fg: "#06251f" }, // gold
  { bg: "#4a1f3d", fg: "#f2dca4" }, // plum
  { bg: "#c2546a", fg: "#fff6f0" }, // kempu
  { bg: "#06251f", fg: "#d9b96a" }, // near-black peacock
  { bg: "#157a63", fg: "#faf0d6" }, // bright peacock
  { bg: "#a87f2e", fg: "#fff8e6" }, // deep gold
  { bg: "#2a3b55", fg: "#dfe8f5" }, // midnight blue
];

export const COLOUR_CARDS: ColourCard[] = PRODUCTS.filter((p) => p.bestSeller)
  .slice(0, 8)
  .map((product, i) => ({
    product,
    title: product.name.split(/\s+/).slice(0, 2).join(" "),
    ...CARD_COLOURS[i % CARD_COLOURS.length],
  }));

/* ---------------------------------------------------------------
   The Muse Reels
   --------------------------------------------------------------- */

export type Reel = {
  n: string;
  duration: string;
  kind: string;
  title: string;
  place: string;
  image: string;
};

const reelSource = PRODUCTS.filter((p) => p.images.length > 0);

export const REELS: Reel[] = [
  { n: "REEL 01", duration: "0:16", kind: "GOLDSHEET HARAM", title: "Kasula Peru", place: "Lamp room, Rajahmundry" },
  { n: "REEL 02", duration: "0:31", kind: "KEMPU STONE", title: "Surya Chandra", place: "The plait, up close" },
  { n: "REEL 03", duration: "0:17", kind: "PEARL & CORAL", title: "Mala Morning", place: "Studio, emerald velvet" },
  { n: "REEL 04", duration: "0:15", kind: "KUNDAN SET", title: "The Bride's Room", place: "Before the muhurtham" },
  { n: "REEL 05", duration: "0:38", kind: "DAILYWARE", title: "Nalla Pusalu", place: "Godavari ghat" },
].map((r, i) => ({ ...r, image: reelSource[(i * 11) % reelSource.length].images[0] }));

/* ---------------------------------------------------------------
   Story + testimonials (from the brand's own words)
   --------------------------------------------------------------- */

export const STORY = {
  eyebrow: "A JOURNEY OF PASSION, LEGACY AND TRUST",
  title: "The Story Behind Viswa Designers",
  paras: [
    "Not every journey begins with clarity — some begin with courage. Deepti Virat, a BSc Chemistry graduate, never imagined her life would turn into jewellery design. She noticed something simple and powerful: women loved gold jewellery, but not the weight, not the cost, and not the limitations.",
    "That is where Viswa Designers began, on one belief — every woman deserves to shine without compromise. Lightweight, gold-plated jewellery that looks rich, feels elegant, and stays affordable. From one order, to hundreds, to more than 50,000 happy customers.",
    "While building the brand she was also a mother of two young children, balancing sleepless nights, family and a business. Today she is a designer, a dreamer, a mother, and a creator of possibilities.",
  ],
  sign: "Deepti Virat — CEO, Viswa Designers",
};

export const PILLARS = [
  { title: "Daily Wear Elegance", body: "Lightweight goldsheet jewellery for everyday style." },
  { title: "Affordable Gold Luxury", body: "Premium look jewellery at budget-friendly prices." },
  { title: "Customisation", body: "We redraw your old designs into something you will actually wear." },
  { title: "50,000+ Customers", body: "Trust built one order, one repeat order, at a time." },
];

export const TESTIMONIALS = [
  {
    quote:
      "I was surprised by the quality! It truly looks like real gold and feels so lightweight. Perfect for daily wear.",
    name: "Priya S.",
    place: "Rajahmundry",
  },
  {
    quote:
      "Affordable, stylish, and elegant. The customization option is amazing — I got my old jewellery redesigned beautifully.",
    name: "Sneha M.",
    place: "Hyderabad",
  },
  {
    quote:
      "Absolutely loved the design and finish. I've received so many compliments wearing Viswa Designers jewellery!",
    name: "Kavya R.",
    place: "Vizag",
  },
];

export const POLICIES = [
  { slug: "terms-conditions", title: "Terms & Conditions" },
  { slug: "privacy-policy", title: "Privacy Policy" },
  { slug: "shipping-policy", title: "Shipping Policy" },
  { slug: "return-and-refund-policy", title: "Return & Refund Policy" },
  { slug: "cancellation-policy", title: "Cancellation Policy" },
];
