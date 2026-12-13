"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/catalog";
import { inr } from "@/lib/format";
import { useStore } from "@/lib/store";
import { BRAND } from "@/lib/site";
import { Arrow, Bag, Check, Heart, Whatsapp } from "./Icons";
import { ProductCard } from "./ProductCard";

const FACTS = [
  "24K gold sheet over a high-quality copper base",
  "Skin-friendly, anti-tarnish finish",
  "Ships in 3–5 working days, insured",
  "7-day replacement if it arrives damaged",
];

export function ProductDetail({ p, related }: { p: Product; related: Product[] }) {
  const [img, setImg] = useState(0);
  const [size, setSize] = useState<string | null>(p.sizes.length === 1 ? p.sizes[0] : null);
  const [qty, setQty] = useState(1);
  const { add, toggleWish, isWished, openDrawer } = useStore();
  const wished = isWished(p.slug);
  const needsSize = p.sizes.length > 1 && !size;

  const waText = encodeURIComponent(
    `Hi Viswa Designers, I'd like to know more about "${p.name}" (${inr(p.price)}).`,
  );

  return (
    <>
      <section className="bg-white px-6 pb-20 pt-10">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-2 lg:gap-16 [&>*]:min-w-0">
          {/* gallery */}
          <div className="flex flex-col-reverse gap-4 sm:flex-row">
            {p.images.length > 1 && (
              <ul className="no-scrollbar flex gap-3 overflow-x-auto sm:flex-col sm:overflow-visible">
                {p.images.map((src, i) => (
                  <li key={src}>
                    <button
                      onClick={() => setImg(i)}
                      aria-label={`View image ${i + 1}`}
                      aria-current={img === i}
                      className={`relative block h-20 w-[66px] shrink-0 overflow-hidden rounded-xl transition-all duration-300 ${
                        img === i ? "ring-2 ring-peacock-600 ring-offset-2" : "opacity-65 hover:opacity-100"
                      }`}
                    >
                      <Image src={src} alt="" fill sizes="66px" className="object-cover" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className="relative aspect-[3/3.6] flex-1 overflow-hidden rounded-3xl bg-ivory-200">
              <Image
                src={p.images[img]}
                alt={p.name}
                fill
                priority
                sizes="(max-width:1024px) 92vw, 560px"
                className="object-cover"
              />
              {p.bestSeller && (
                <span className="absolute left-4 top-4 rounded-full bg-peacock-900/90 px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-gold-200">
                  Best seller
                </span>
              )}
            </div>
          </div>

          {/* buy box */}
          <div className="lg:pt-6">
            <p className="eyebrow text-ink-soft">
              {p.metal} ·{" "}
              <Link href={`/collection/${p.group}`} className="underline underline-offset-4 hover:text-peacock-600">
                {p.groupLabel}
              </Link>
            </p>
            <h1 className="display mt-3 text-[clamp(2rem,4.4vw,3.2rem)]">{p.name}</h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="display text-[2rem] text-peacock-600">{inr(p.price)}</span>
              {p.compareAt && (
                <span className="text-ink-soft line-through">{inr(p.compareAt)}</span>
              )}
              <span className="text-sm text-ink-soft">incl. taxes</span>
            </div>

            <p className="mt-5 max-w-[52ch] leading-relaxed text-ink-soft">{p.craft}</p>

            {/* size */}
            {p.sizes.length > 1 && (
              <fieldset className="mt-7">
                <legend className="eyebrow mb-3 text-ink-soft">Choose a size</legend>
                <div className="flex flex-wrap gap-2">
                  {p.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      aria-pressed={size === s}
                      className={`min-w-[64px] rounded-full border px-4 py-2.5 text-[0.9rem] transition-colors duration-300 ${
                        size === s
                          ? "border-peacock-600 bg-peacock-600 text-gold-200"
                          : "border-ink/14 hover:border-gold-500"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {/* qty */}
            <div className="mt-6 flex items-center gap-4">
              <span className="eyebrow text-ink-soft">Quantity</span>
              <div className="flex items-center gap-1 rounded-full border border-ink/12 p-1">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="grid h-9 w-9 place-items-center rounded-full hover:bg-ivory-200"
                >
                  −
                </button>
                <span className="w-7 text-center font-semibold">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(9, q + 1))}
                  aria-label="Increase quantity"
                  className="grid h-9 w-9 place-items-center rounded-full hover:bg-ivory-200"
                >
                  +
                </button>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-2.5">
              <button
                onClick={() => {
                  if (needsSize) return;
                  add(p.slug, { size: size ?? p.sizes[0], qty });
                  openDrawer("cart");
                }}
                disabled={needsSize}
                className={`btn flex-1 justify-center !pl-7 ${
                  needsSize ? "cursor-not-allowed bg-ivory-200 text-ink-soft" : "btn-primary"
                }`}
              >
                {needsSize ? "Select a size" : "Add to bag"}
                <span className="btn-chip">
                  <Bag />
                </span>
              </button>
              <button
                onClick={() => toggleWish(p.slug)}
                aria-label={`${wished ? "Remove from" : "Save to"} wishlist`}
                aria-pressed={wished}
                className={`grid h-[52px] w-[52px] place-items-center rounded-full border transition-colors duration-300 ${
                  wished
                    ? "border-kempu-500 bg-kempu-500 text-white"
                    : "border-ink/14 hover:border-kempu-500 hover:text-kempu-500"
                }`}
              >
                <Heart filled={wished} />
              </button>
            </div>

            <a
              href={`https://wa.me/${BRAND.phone.replace(/\D/g, "")}?text=${waText}`}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-ghost mt-2.5 w-full justify-center !pl-7"
            >
              Ask about this piece on WhatsApp
              <span className="btn-chip">
                <Whatsapp />
              </span>
            </a>

            <ul className="mt-9 grid gap-2.5 border-t border-ink/10 pt-7">
              {FACTS.map((f) => (
                <li key={f} className="flex items-start gap-3 text-[0.95rem] text-ink-soft">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-peacock-50 text-peacock-600">
                    <Check width={13} height={13} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-3 rounded-2xl bg-ivory p-5 text-[0.92rem] sm:grid-cols-3">
              <Spec k="Metal" v={p.metal} />
              <Spec k="Category" v={p.groupLabel} />
              <Spec k="Approx. weight" v={`${p.weight} g`} />
              <Spec k="Finish" v="Antique gold" />
              <Spec k="Made in" v="Rajahmundry" />
              <Spec k="SKU" v={`VD-${p.id}`} />
            </dl>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-ivory px-6 py-20">
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-10 flex items-end justify-between gap-6">
              <h2 className="display text-[clamp(1.8rem,4vw,2.8rem)]">
                Wears well <span className="grad-brand">with this</span>
              </h2>
              <Link href={`/collection/${p.group}`} className="btn btn-ghost hidden sm:inline-flex">
                All {p.groupLabel.toLowerCase()}
                <span className="btn-chip">
                  <Arrow />
                </span>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
              {related.map((r) => (
                <ProductCard key={r.slug} p={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function Spec({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">{k}</dt>
      <dd className="mt-0.5 font-medium">{v}</dd>
    </div>
  );
}
