// Pulls the live catalogue (in-stock products and their categories) into
// src/data/woo.json, which the site reads at build time. Run by the deploy
// workflow before every build (and on a schedule), so stock and new
// categories reach the site without editing code.
//
// Source: the Viswa Jewels ERP (ERP_FEED_URL, its /api/site/catalog feed),
// which is where products are managed. If the ERP can't be reached, the
// WooCommerce Store API is used instead; if neither can, the committed
// woo.json is kept and the build carries on with the last good copy.
import { writeFile } from "node:fs/promises";

const STORE = process.env.WOO_STORE_URL ?? "https://viswajewels.com";
const API = `${STORE}/wp-json/wc/store/v1`;
const OUT = new URL("../src/data/woo.json", import.meta.url);
const ERP_FEED = process.env.ERP_FEED_URL ?? "https://crm.viswajewels.com/api/site/catalog";

/** The ERP feed, trimmed to the fields the site uses. */
async function fromErp() {
  const res = await fetch(ERP_FEED, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`ERP feed: HTTP ${res.status}`);
  const feed = await res.json();
  if (!Array.isArray(feed.products) || feed.products.length === 0) throw new Error("ERP feed: no products");
  return {
    syncedAt: new Date().toISOString(),
    store: "erp",
    categories: feed.categories.map((c) => ({
      id: c.id, name: c.name, slug: c.slug, parent: c.parent, image: c.image ?? null,
    })),
    products: feed.products.map((p) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      price: p.price,
      regular: p.regular,
      images: (p.images ?? []).slice(0, 3),
      categories: p.categories ?? [],
      summary: (p.summary ?? "").slice(0, 240),
      permalink: p.permalink ?? "",
      sizes: (p.sizes ?? []).map(String),
    })),
  };
}

async function all(path) {
  const items = [];
  for (let page = 1; page < 50; page++) {
    const sep = path.includes("?") ? "&" : "?";
    const res = await fetch(`${API}${path}${sep}per_page=100&page=${page}`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error(`${path} page ${page}: HTTP ${res.status}`);
    const batch = await res.json();
    items.push(...batch);
    const pages = Number(res.headers.get("x-wp-totalpages") ?? 1);
    if (page >= pages || batch.length === 0) break;
  }
  return items;
}

const strip = (html = "") =>
  html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

async function fromWoo() {
  const [categories, products] = await Promise.all([
    all("/products/categories"),
    all("/products?stock_status=instock"),
  ]);

  const data = {
    syncedAt: new Date().toISOString(),
    store: STORE,
    categories: categories.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      parent: c.parent,
      image: c.image?.src ?? null,
    })),
    products: products
      .filter((p) => p.is_in_stock)
      .map((p) => {
        const minor = 10 ** (p.prices?.currency_minor_unit ?? 2);
        return {
          id: p.id,
          slug: p.slug,
          name: p.name,
          price: Number(p.prices?.price ?? 0) / minor,
          regular: Number(p.prices?.regular_price ?? 0) / minor,
          images: (p.images ?? []).slice(0, 3).map((i) => i.src),
          categories: (p.categories ?? []).map((c) => c.id),
          summary: strip(p.short_description).slice(0, 240),
          permalink: p.permalink,
          sizes: [],
        };
      }),
  };
  return data;
}

try {
  let data;
  try {
    data = await fromErp();
  } catch (err) {
    console.warn(`${err.message}; reading the WooCommerce store instead`);
    data = await fromWoo();
  }
  await writeFile(OUT, JSON.stringify(data, null, 1) + "\n");
  console.log(
    `catalogue sync (${data.store === "erp" ? "ERP" : "WooCommerce"}): ${data.products.length} in-stock products, ${data.categories.length} categories`,
  );
} catch (err) {
  console.warn(`woo sync skipped, keeping the last good woo.json: ${err.message}`);
}
