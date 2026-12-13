"use client";

import { useMemo, useState } from "react";
import { GROUPS, PRODUCTS } from "@/lib/catalog";
import { inr } from "@/lib/format";
import { ProductCard } from "./ProductCard";
import { Close, Search } from "./Icons";

type Sort = "featured" | "low" | "high" | "name";

const METALS = ["Gold Sheet", "916 Hallmark", "Silver"];
const SORTS: { id: Sort; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "low", label: "Price: low to high" },
  { id: "high", label: "Price: high to low" },
  { id: "name", label: "A – Z" },
];

export function ShopGrid({ lockGroup }: { lockGroup?: string }) {
  const [group, setGroup] = useState(lockGroup ?? "all");
  const [metals, setMetals] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("featured");
  const [shown, setShown] = useState(24);

  const results = useMemo(() => {
    let out = PRODUCTS.slice();
    if (group !== "all") out = out.filter((p) => p.group === group);
    if (metals.length) out = out.filter((p) => metals.includes(p.metal));
    if (tags.includes("best")) out = out.filter((p) => p.bestSeller);
    if (tags.includes("bridal")) out = out.filter((p) => p.bridal);
    if (tags.includes("mens")) out = out.filter((p) => p.mens);
    const needle = q.trim().toLowerCase();
    if (needle)
      out = out.filter(
        (p) =>
          p.name.toLowerCase().includes(needle) ||
          p.groupLabel.toLowerCase().includes(needle) ||
          p.metal.toLowerCase().includes(needle),
      );

    if (sort === "low") out.sort((a, b) => a.price - b.price);
    else if (sort === "high") out.sort((a, b) => b.price - a.price);
    else if (sort === "name") out.sort((a, b) => a.name.localeCompare(b.name));
    else out.sort((a, b) => Number(b.bestSeller) - Number(a.bestSeller));
    return out;
  }, [group, metals, tags, q, sort]);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const groupChips = useMemo(
    () => [
      { slug: "all", label: "All pieces", count: PRODUCTS.length },
      ...GROUPS.map((g) => ({
        slug: g.slug,
        label: g.label,
        count: PRODUCTS.filter((p) => p.group === g.slug).length,
      })).filter((g) => g.count > 0),
    ],
    [],
  );

  const dirty = group !== (lockGroup ?? "all") || metals.length > 0 || tags.length > 0 || q !== "";

  return (
    <section className="bg-white px-6 py-14">
      <div className="mx-auto max-w-[1400px]">
        {/* search + sort */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search the collection</span>
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft">
              <Search />
            </span>
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setShown(24);
              }}
              placeholder="Search harams, buttalu, black beads…"
              className="w-full rounded-full border border-ink/12 bg-ivory py-3.5 pl-12 pr-4 text-[0.95rem] outline-none transition-colors placeholder:text-ink-soft/70 focus:border-peacock-600"
            />
            {q && (
              <button
                onClick={() => setQ("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-ink-soft hover:bg-ivory-200"
              >
                <Close />
              </button>
            )}
          </label>

          <label className="flex items-center gap-2 text-sm">
            <span className="text-ink-soft">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-full border border-ink/12 bg-white px-4 py-3 text-[0.9rem] outline-none focus:border-peacock-600"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* category chips */}
        {!lockGroup && (
          <div className="mb-3 flex flex-wrap gap-2.5">
            {groupChips.map((g) => (
              <button
                key={g.slug}
                onClick={() => {
                  setGroup(g.slug);
                  setShown(24);
                }}
                data-active={group === g.slug}
                className="chip"
              >
                {g.label}
                <span className="chip-count">{g.count}</span>
              </button>
            ))}
          </div>
        )}

        {/* metal + tag filters */}
        <div className="mb-8 flex flex-wrap items-center gap-2.5">
          {METALS.map((m) => (
            <button
              key={m}
              onClick={() => {
                toggle(metals, setMetals, m);
                setShown(24);
              }}
              data-active={metals.includes(m)}
              className="chip !py-2 !text-[0.84rem]"
            >
              {m}
            </button>
          ))}
          <span className="mx-1 hidden h-5 w-px bg-ink/12 sm:block" />
          {[
            { id: "best", label: "Best sellers" },
            { id: "bridal", label: "Bridal" },
            { id: "mens", label: "Men's" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => {
                toggle(tags, setTags, t.id);
                setShown(24);
              }}
              data-active={tags.includes(t.id)}
              className="chip !py-2 !text-[0.84rem]"
            >
              {t.label}
            </button>
          ))}
          {dirty && (
            <button
              onClick={() => {
                setGroup(lockGroup ?? "all");
                setMetals([]);
                setTags([]);
                setQ("");
              }}
              className="ml-1 text-sm text-ink-soft underline underline-offset-4 hover:text-kempu-500"
            >
              Clear all
            </button>
          )}
        </div>

        <p className="mb-6 text-sm text-ink-soft">
          {results.length} {results.length === 1 ? "piece" : "pieces"}
          {results.length > 0 && (
            <>
              {" "}
              · from{" "}
              <span className="font-semibold text-ink">
                {inr(Math.min(...results.map((p) => p.price)))}
              </span>
            </>
          )}
        </p>

        {results.length === 0 ? (
          <div className="grid place-items-center rounded-3xl border border-dashed border-ink/15 py-24 text-center">
            <p className="display text-2xl">Nothing matches that yet</p>
            <p className="mt-2 max-w-[36ch] text-ink-soft">
              Try a different category, or tell us what you are looking for and we will make it.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
              {results.slice(0, shown).map((p, i) => (
                <ProductCard key={p.slug} p={p} priority={i < 4} />
              ))}
            </div>
            {shown < results.length && (
              <div className="mt-14 flex justify-center">
                <button onClick={() => setShown((s) => s + 24)} className="btn btn-ghost !px-8">
                  Load more ({results.length - shown} left)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
