"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PRODUCTS, bridalPieces } from "@/lib/catalog";
import { clamp, inr, wrap } from "@/lib/format";
import { useStore } from "@/lib/store";
import { ArrowLeft, ArrowRight, Bag, Heart } from "../Icons";

/** bridal first, then the heaviest best-sellers, so the carousel is always full */
const ITEMS = [
  ...bridalPieces,
  ...PRODUCTS.filter((p) => !p.bridal && p.bestSeller).sort((a, b) => b.price - a.price),
].slice(0, 9);

/** a stable pseudo-discount on a few cards */
const DISCOUNT: Record<number, number> = { 1: 8, 3: 12, 5: 10, 7: 15 };

export function BridalVault() {
  const [index, setIndex] = useState(Math.floor(ITEMS.length / 2));
  const { add, toggleWish, isWished } = useStore();
  const n = ITEMS.length;

  const go = useCallback((d: number) => setIndex((i) => wrap(i + d, n)), [n]);
  const current = ITEMS[index];
  const off = DISCOUNT[index];

  return (
    <section id="bridal" className="relative overflow-hidden bg-white px-6 pb-28 pt-12">
      <div className="mx-auto max-w-[1400px] text-center">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="eyebrow eyebrow-rule mb-5 inline-flex text-ink-soft"
        >
          For the muhurtham and every vow after
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="display text-[clamp(2.4rem,6.4vw,5.2rem)]"
        >
          The Bridal <span className="grad-brand">Vault</span>
        </motion.h2>
      </div>

      {/* curved arch carousel */}
      <div
        className="relative mx-auto mt-14 h-[clamp(330px,42vw,470px)] max-w-[1600px]"
        style={{ perspective: "1700px" }}
      >
        {ITEMS.map((p, i) => {
          let d = i - index;
          if (d > n / 2) d -= n;
          if (d < -n / 2) d += n;
          const abs = Math.abs(d);
          if (abs > 3.5) return null;
          const centre = d === 0;
          const pct = DISCOUNT[i];

          return (
            <button
              key={p.slug}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${p.name}, ${inr(p.price)}`}
              aria-current={centre}
              className="absolute left-1/2 top-1/2 block w-[clamp(170px,19vw,260px)] origin-bottom"
              style={{
                transform: `translate(-50%,-50%) translateX(${d * 78}%) translateY(${
                  abs * abs * 13
                }px) rotate(${d * 6}deg) scale(${1 - abs * 0.08})`,
                zIndex: 20 - abs,
                opacity: clamp(1 - abs * 0.2, 0, 1),
                filter: centre ? "none" : `blur(${abs * 1.1}px)`,
                transition: "all .75s cubic-bezier(.22,1,.36,1)",
              }}
            >
              {/* arch-topped card */}
              <span
                className="relative block aspect-[3/4.2] overflow-hidden bg-ivory-200"
                style={{
                  borderRadius: "999px 999px 16px 16px",
                  boxShadow: centre
                    ? "0 50px 80px -34px rgba(4,24,20,.6)"
                    : "0 26px 50px -30px rgba(4,24,20,.5)",
                  outline: centre ? "2px solid var(--color-gold-400)" : "none",
                  outlineOffset: "4px",
                }}
              >
                <Image
                  src={p.images[0]}
                  alt=""
                  fill
                  sizes="260px"
                  className="object-cover"
                  draggable={false}
                />
                {!centre && <span aria-hidden className="absolute inset-0 bg-white/25" />}
              </span>

              {pct && (
                <span className="absolute -right-2 top-[26%] rounded-l-full bg-peacock-600 px-3 py-1.5 text-[0.72rem] font-bold text-gold-200 shadow-lg">
                  −{pct}%
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* details under the centre card */}
      <div className="mx-auto mt-8 max-w-[640px] px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            <Link href={`/product/${current.slug}`} className="display block text-[clamp(1.6rem,3.4vw,2.4rem)] hover:text-peacock-600">
              {current.name}
            </Link>
            <p className="mt-1.5 text-ink-soft">
              {current.metal} · {current.craft.split(/[.,]/)[0]}
            </p>
            <p className="display mt-3 text-[1.6rem] text-gold-600">
              {off ? (
                <>
                  <span className="mr-3 text-[1.05rem] font-medium text-ink-soft line-through">
                    {inr(current.price)}
                  </span>
                  {inr(current.price * (1 - off / 100))}
                </>
              ) : (
                inr(current.price)
              )}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-7 flex items-center justify-center gap-2.5">
          <button
            onClick={() => go(-1)}
            aria-label="Previous bridal piece"
            className="grid h-12 w-12 place-items-center rounded-full border border-ink/14 transition-colors hover:border-peacock-600 hover:text-peacock-600"
          >
            <ArrowLeft />
          </button>
          <button
            onClick={() => add(current.slug, { size: current.sizes[0] })}
            className="btn btn-primary !pl-7"
          >
            Add to bag
            <span className="btn-chip">
              <Bag />
            </span>
          </button>
          <button
            onClick={() => toggleWish(current.slug)}
            aria-label={`${isWished(current.slug) ? "Remove from" : "Save to"} wishlist`}
            aria-pressed={isWished(current.slug)}
            className={`grid h-12 w-12 place-items-center rounded-full border transition-colors ${
              isWished(current.slug)
                ? "border-kempu-500 bg-kempu-500 text-white"
                : "border-ink/14 hover:border-kempu-500 hover:text-kempu-500"
            }`}
          >
            <Heart filled={isWished(current.slug)} />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next bridal piece"
            className="grid h-12 w-12 place-items-center rounded-full border border-ink/14 transition-colors hover:border-peacock-600 hover:text-peacock-600"
          >
            <ArrowRight />
          </button>
        </div>

        <Link
          href="/bridal"
          className="mt-6 inline-block text-[0.78rem] font-semibold uppercase tracking-[0.16em] underline underline-offset-4 hover:text-peacock-600"
        >
          Open the full bridal vault
        </Link>
      </div>
    </section>
  );
}
