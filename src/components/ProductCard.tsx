"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/catalog";
import { inr } from "@/lib/format";
import { useStore } from "@/lib/store";
import { Bag, Heart } from "./Icons";

export function ProductCard({ p, priority }: { p: Product; priority?: boolean }) {
  const { add, toggleWish, isWished } = useStore();
  const [hover, setHover] = useState(false);
  const wished = isWished(p.slug);
  const alt = p.images[1] ?? p.images[0];

  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group relative flex flex-col"
    >
      <Link
        href={`/product/${p.slug}`}
        className="relative block aspect-[3/3.6] overflow-hidden rounded-2xl bg-ivory-200"
      >
        <Image
          src={p.images[0]}
          alt={p.name}
          fill
          priority={priority}
          sizes="(max-width:640px) 48vw, (max-width:1024px) 31vw, 23vw"
          className="object-cover transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
          style={{ opacity: hover && alt !== p.images[0] ? 0 : 1, transform: hover ? "scale(1.05)" : "none" }}
        />
        {alt !== p.images[0] && (
          <Image
            src={alt}
            alt=""
            fill
            sizes="(max-width:640px) 48vw, (max-width:1024px) 31vw, 23vw"
            className="object-cover transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
            style={{ opacity: hover ? 1 : 0, transform: hover ? "scale(1.05)" : "none" }}
          />
        )}

        {(p.bestSeller || p.bridal) && (
          <span className="absolute left-3 top-3 rounded-full bg-peacock-900/90 px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-gold-200 backdrop-blur-sm">
            {p.bridal ? "Bridal" : "Best seller"}
          </span>
        )}
      </Link>

      <button
        onClick={() => toggleWish(p.slug)}
        aria-label={`${wished ? "Remove" : "Save"} ${p.name}`}
        aria-pressed={wished}
        className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full backdrop-blur-sm transition-all duration-300 ${
          wished
            ? "bg-kempu-500 text-white"
            : "bg-white/88 text-ink hover:bg-white hover:text-kempu-500"
        }`}
      >
        <Heart filled={wished} />
      </button>

      <div className="mt-3.5 flex flex-1 flex-col">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
          {p.metal} · {p.groupLabel}
        </p>
        <Link
          href={`/product/${p.slug}`}
          className="mt-1 line-clamp-2 font-medium leading-snug transition-colors hover:text-peacock-600"
        >
          {p.name}
        </Link>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="display text-[1.12rem] text-peacock-600">{inr(p.price)}</span>
          <button
            onClick={() => add(p.slug, { size: p.sizes[0] })}
            aria-label={`Add ${p.name} to bag`}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/12 transition-all duration-300 hover:border-peacock-600 hover:bg-peacock-600 hover:text-gold-200"
          >
            <Bag />
          </button>
        </div>
      </div>
    </article>
  );
}
