"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { PRODUCTS } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { Arrow, Heart } from "@/components/Icons";

export function WishlistView() {
  const { wishlist, ready, addMany } = useStore();
  const items = wishlist
    .map((s) => PRODUCTS.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => !!p);

  if (!ready) return <div className="min-h-[40vh] bg-white" aria-busy="true" />;

  if (items.length === 0) {
    return (
      <section className="grid min-h-[52vh] place-items-center bg-white px-6 py-24 text-center">
        <div>
          <span className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full bg-ivory-200 text-peacock-600">
            <Heart width={26} height={26} />
          </span>
          <h2 className="display text-3xl">Nothing saved yet</h2>
          <p className="mx-auto mt-3 max-w-[40ch] text-ink-soft">
            Tap the heart on any piece and it will wait for you here.
          </p>
          <Link href="/shop" className="btn btn-primary mt-8">
            Browse the collection
            <span className="btn-chip">
              <Arrow />
            </span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white px-6 py-16">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="display text-2xl">
            {items.length} {items.length === 1 ? "piece" : "pieces"} saved
          </h2>
          <button
            onClick={() => addMany(items.map((i) => i.slug), "Wishlist added to bag")}
            className="btn btn-primary"
          >
            Add everything to the bag
            <span className="btn-chip">
              <Arrow />
            </span>
          </button>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((p, i) => (
            <ProductCard key={p.slug} p={p} priority={i < 4} />
          ))}
        </div>
      </div>
    </section>
  );
}
