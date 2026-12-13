"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "@/lib/store";
import { PRODUCTS } from "@/lib/catalog";
import { inr } from "@/lib/format";
import { Arrow, Bag, Close, Heart, Minus, Plus } from "./Icons";

export function Drawer() {
  const { drawer, openDrawer, lines, cartTotal, setQty, remove, wishlist, toggleWish, add } =
    useStore();
  const open = drawer !== null;
  const isCart = drawer === "cart";

  const wished = wishlist
    .map((s) => PRODUCTS.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => !!p);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => openDrawer(null)}
            className="fixed inset-0 z-[60] bg-peacock-950/60 backdrop-blur-[3px]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={isCart ? "Your bag" : "Your wishlist"}
            className="fixed inset-y-0 right-0 z-[61] flex w-[min(100vw,440px)] flex-col bg-white shadow-2xl"
          >
            <header className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <h2 className="display text-2xl">{isCart ? "Your bag" : "Your wishlist"}</h2>
              <button
                onClick={() => openDrawer(null)}
                aria-label="Close"
                className="grid h-10 w-10 place-items-center rounded-full border border-ink/12 transition-colors hover:bg-ivory-200"
              >
                <Close />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {isCart ? (
                lines.length === 0 ? (
                  <Empty
                    icon={<Bag />}
                    title="Your bag is empty"
                    body="Everything you add from the rail, the sets or the bridal vault will gather here."
                  />
                ) : (
                  <ul className="grid gap-5">
                    {lines.map(({ product, line }) => (
                      <li key={product.slug + (line.size ?? "")} className="flex min-w-0 gap-4">
                        <Link
                          href={`/product/${product.slug}`}
                          onClick={() => openDrawer(null)}
                          className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-ivory-200"
                        >
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </Link>
                        <div className="min-w-0 flex-1">
                          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                            {product.metal}
                          </p>
                          <Link
                            href={`/product/${product.slug}`}
                            onClick={() => openDrawer(null)}
                            className="block truncate font-medium hover:text-peacock-600"
                          >
                            {product.name}
                          </Link>
                          {line.size && line.size !== "One size" && (
                            <p className="text-sm text-ink-soft">Size {line.size}</p>
                          )}
                          <p className="mt-1 font-semibold text-peacock-600">{inr(product.price)}</p>

                          <div className="mt-2 flex items-center gap-3">
                            <div className="flex items-center gap-1 rounded-full border border-ink/12 p-1">
                              <button
                                aria-label="Decrease quantity"
                                onClick={() => setQty(product.slug, line.size, line.qty - 1)}
                                className="grid h-7 w-7 place-items-center rounded-full hover:bg-ivory-200"
                              >
                                <Minus />
                              </button>
                              <span className="w-5 text-center text-sm font-semibold">
                                {line.qty}
                              </span>
                              <button
                                aria-label="Increase quantity"
                                onClick={() => setQty(product.slug, line.size, line.qty + 1)}
                                className="grid h-7 w-7 place-items-center rounded-full hover:bg-ivory-200"
                              >
                                <Plus />
                              </button>
                            </div>
                            <button
                              onClick={() => remove(product.slug, line.size)}
                              className="text-sm text-ink-soft underline underline-offset-4 hover:text-kempu-500"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )
              ) : wished.length === 0 ? (
                <Empty
                  icon={<Heart />}
                  title="Nothing saved yet"
                  body="Tap the heart on any piece to keep it here while you think about it."
                />
              ) : (
                <ul className="grid gap-5">
                  {wished.map((p) => (
                    <li key={p.slug} className="flex min-w-0 gap-4">
                      <Link
                        href={`/product/${p.slug}`}
                        onClick={() => openDrawer(null)}
                        className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-ivory-200"
                      >
                        <Image src={p.images[0]} alt={p.name} fill sizes="80px" className="object-cover" />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/product/${p.slug}`}
                          onClick={() => openDrawer(null)}
                          className="block truncate font-medium hover:text-peacock-600"
                        >
                          {p.name}
                        </Link>
                        <p className="mt-1 font-semibold text-peacock-600">{inr(p.price)}</p>
                        <div className="mt-2 flex gap-3">
                          <button
                            onClick={() => add(p.slug, { size: p.sizes[0] })}
                            className="text-sm font-semibold text-peacock-600 underline underline-offset-4"
                          >
                            Add to bag
                          </button>
                          <button
                            onClick={() => toggleWish(p.slug)}
                            className="text-sm text-ink-soft underline underline-offset-4 hover:text-kempu-500"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {isCart && lines.length > 0 && (
              <footer className="border-t border-ink/10 px-6 py-5">
                <div className="mb-1 flex items-baseline justify-between">
                  <span className="text-ink-soft">Subtotal</span>
                  <span className="display text-2xl">{inr(cartTotal)}</span>
                </div>
                <p className="mb-4 text-sm text-ink-soft">
                  Shipping and making charges are confirmed on WhatsApp before dispatch.
                </p>
                <Link
                  href="/cart"
                  onClick={() => openDrawer(null)}
                  className="btn btn-primary w-full justify-center"
                >
                  Review the bag
                  <span className="btn-chip">
                    <Arrow />
                  </span>
                </Link>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function Empty({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="grid place-items-center py-20 text-center">
      <span className="mb-4 grid h-16 w-16 place-items-center rounded-full bg-ivory-200 text-peacock-600">
        {icon}
      </span>
      <p className="display text-xl">{title}</p>
      <p className="mt-2 max-w-[28ch] text-sm text-ink-soft">{body}</p>
      <Link href="/shop" className="btn btn-ghost mt-6">
        Browse the collection
        <span className="btn-chip">
          <Arrow />
        </span>
      </Link>
    </div>
  );
}
