"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SETS } from "@/lib/site";
import { PRODUCTS } from "@/lib/catalog";
import { inr, clamp, wrap } from "@/lib/format";
import { useStore } from "@/lib/store";
import { SectionHead } from "../SectionHead";
import { ArrowLeft, ArrowRight, Arrow, Bag, Heart, Plus } from "../Icons";

const BUNDLE_OFF = 0.1;

export function StyleTheSet() {
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState(0); // live drag, in slide units
  const [dragging, setDragging] = useState(false); // slides follow the finger, untransitioned
  const trackRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ id: number; x: number } | null>(null);
  const { add, addMany, toggleWish, isWished } = useStore();

  const n = SETS.length;
  const look = SETS[Math.min(index, n - 1)];
  const pieces = look.slugs
    .map((s) => PRODUCTS.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => !!p);

  const full = pieces.reduce((t, p) => t + p.price, 0);
  const bundle = Math.round(full * (1 - BUNDLE_OFF));

  const go = useCallback((d: number) => setIndex((i) => wrap(i + d, n)), [n]);

  // keyboard
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, [go]);

  // wheel → horizontal travel
  const wheelAcc = useRef(0);
  const onWheel = (e: React.WheelEvent) => {
    const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : 0;
    if (!dx) return;
    e.preventDefault();
    wheelAcc.current += dx;
    if (Math.abs(wheelAcc.current) > 90) {
      go(wheelAcc.current > 0 ? 1 : -1);
      wheelAcc.current = 0;
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    pointer.current = { id: e.pointerId, x: e.clientX };
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointer.current || pointer.current.id !== e.pointerId) return;
    const w = trackRef.current?.clientWidth ?? 1000;
    setDrag(clamp((e.clientX - pointer.current.x) / (w * 0.22), -1.6, 1.6));
  };
  const endDrag = (e: React.PointerEvent) => {
    if (!pointer.current || pointer.current.id !== e.pointerId) return;
    pointer.current = null;
    setDragging(false);
    if (Math.abs(drag) > 0.42) go(drag > 0 ? -1 : 1);
    setDrag(0);
  };

  return (
    <section id="style-the-set" className="relative bg-white px-6 pb-24 pt-20 sm:pb-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_370px] lg:gap-14">
          {/* ------------------------------- stage */}
          <div className="min-w-0">
            <SectionHead
              eyebrow="Styled head to toe"
              lead="Style the"
              accent="Set."
              note="Every collection in the store, showing only the pieces in stock right now. Drag the stage to change the set."
            />

            <div
              ref={trackRef}
              tabIndex={0}
              role="group"
              aria-label="Set carousel. Use the left and right arrow keys."
              onWheel={onWheel}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              className="relative h-[clamp(380px,52vw,560px)] cursor-grab touch-pan-y select-none overflow-hidden outline-none active:cursor-grabbing"
              style={{ perspective: "1600px" }}
            >
              {SETS.map((l, i) => {
                // signed distance from centre, wrapped so the ring is seamless
                let d = i - index;
                if (d > n / 2) d -= n;
                if (d < -n / 2) d += n;
                d += drag;

                const abs = Math.abs(d);
                if (abs > 3.2) return null;

                const isCentre = Math.round(d) === 0;

                return (
                  <button
                    type="button"
                    key={l.id}
                    onClick={() => !isCentre && setIndex(i)}
                    aria-label={`${l.name}, set ${i + 1} of ${n}`}
                    aria-current={isCentre}
                    tabIndex={isCentre ? 0 : -1}
                    className="absolute left-1/2 top-1/2 block origin-center"
                    style={{
                      width: "clamp(200px, 25vw, 300px)",
                      transform: `translate(-50%,-50%) translateX(${d * 82}%) scale(${
                        1 - abs * 0.12
                      }) rotateY(${d * -8}deg)`,
                      filter: `blur(${Math.min(abs * 3.4, 9)}px)`,
                      opacity: clamp(1 - abs * 0.3, 0, 1),
                      zIndex: 20 - Math.round(abs * 4),
                      transition: dragging
                        ? "none"
                        : "transform .72s cubic-bezier(.22,1,.36,1), filter .6s, opacity .6s",
                      pointerEvents: abs > 1.6 ? "none" : "auto",
                      cursor: isCentre ? "grab" : "pointer",
                    }}
                  >
                    <span className="relative block aspect-[3/4.1] overflow-hidden rounded-[26px] bg-ivory-200 shadow-[0_38px_70px_-34px_rgba(4,24,20,.6)]">
                      <Image
                        src={l.cover}
                        alt=""
                        fill
                        draggable={false}
                        sizes="300px"
                        className="object-cover"
                      />
                      <span
                        aria-hidden
                        className="absolute inset-0 bg-[linear-gradient(180deg,transparent_52%,rgba(4,24,20,.72))]"
                      />
                      <span className="absolute inset-x-0 bottom-0 p-4 text-left">
                        <span className="eyebrow block !text-[0.6rem] text-gold-300">
                          {l.occasion}
                        </span>
                        <span className="display mt-1 block text-[1.22rem] text-white">
                          {l.name}
                        </span>
                      </span>
                    </span>
                    {/* floor shadow */}
                    <span
                      aria-hidden
                      className="mx-auto mt-3 block h-3 w-[72%] rounded-[50%] bg-ink/18 blur-md"
                    />
                  </button>
                );
              })}
            </div>

            {/* counter row */}
            <div className="mt-5 flex items-center gap-4">
              <button
                onClick={() => go(-1)}
                aria-label="Previous set"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/14 transition-all duration-300 hover:border-peacock-600 hover:text-peacock-600"
              >
                <ArrowLeft />
              </button>
              <div className="flex-1">
                <div className="mb-2 flex items-baseline justify-between text-sm">
                  <span className="font-medium">
                    {index + 1} of {n} · <span className="text-ink-soft">{look.name}</span>
                  </span>
                  <span className="hidden items-center gap-2 text-ink-soft sm:flex">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold-500" />
                    Scroll or drag
                  </span>
                </div>
                <div className="h-[3px] w-full overflow-hidden rounded-full bg-ivory-200">
                  <div
                    className="h-full rounded-full bg-[linear-gradient(90deg,#0e5244,#c79a3e)] transition-[width] duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
                    style={{ width: `${((index + 1) / n) * 100}%` }}
                  />
                </div>
              </div>
              <button
                onClick={() => go(1)}
                aria-label="Next set"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/14 transition-all duration-300 hover:border-peacock-600 hover:text-peacock-600"
              >
                <ArrowRight />
              </button>
            </div>
          </div>

          {/* ------------------------------- in this set */}
          <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[28px] border border-ink/10 bg-ivory p-5">
              <div className="mb-4 flex items-baseline justify-between">
                <h3 className="display text-xl">In this set</h3>
                <span className="text-sm text-ink-soft">
                  {pieces.length} {pieces.length === 1 ? "piece" : "pieces"}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.ul
                  key={look.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="-mr-2 grid max-h-[min(56vh,440px)] gap-1 overflow-y-auto overscroll-contain pr-2 [scrollbar-color:rgba(14,82,68,.35)_transparent] [scrollbar-width:thin]"
                >
                  {pieces.map((p, i) => (
                    <li
                      key={p.slug}
                      className="group flex min-w-0 items-center gap-3 rounded-2xl p-2 transition-colors duration-300 hover:bg-white"
                    >
                      <Link
                        href={`/product/${p.slug}`}
                        className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white"
                      >
                        <Image src={p.images[0]} alt={p.name} fill sizes="56px" className="object-cover" />
                        <span className="absolute left-1 top-1 grid h-[18px] w-[18px] place-items-center rounded-full bg-peacock-900/85 text-[0.6rem] font-bold text-gold-200">
                          {i + 1}
                        </span>
                      </Link>

                      <div className="min-w-0 flex-1">
                        <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                          VISWA · {p.groupLabel}
                        </p>
                        <Link
                          href={`/product/${p.slug}`}
                          className="block truncate text-[0.92rem] font-medium leading-snug hover:text-peacock-600"
                        >
                          {p.name}
                        </Link>
                        <p className="text-[0.85rem] text-ink-soft">{inr(p.price)}</p>
                      </div>

                      <button
                        onClick={() => toggleWish(p.slug)}
                        aria-label={`${isWished(p.slug) ? "Remove" : "Save"} ${p.name}`}
                        aria-pressed={isWished(p.slug)}
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                          isWished(p.slug)
                            ? "border-kempu-500 bg-kempu-500 text-white"
                            : "border-ink/12 hover:border-kempu-500 hover:text-kempu-500"
                        }`}
                      >
                        <Heart filled={isWished(p.slug)} />
                      </button>
                      <button
                        onClick={() => add(p.slug, { size: p.sizes[0] })}
                        aria-label={`Add ${p.name} to bag`}
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/12 transition-colors duration-300 hover:border-peacock-600 hover:bg-peacock-600 hover:text-gold-200"
                      >
                        <Plus />
                      </button>
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>
              {pieces.length > 5 && (
                <p className="mt-2 flex items-center justify-center gap-2 text-[0.75rem] text-ink-soft">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold-500" />
                  Scroll the list for all {pieces.length}
                </p>
              )}

              <div className="mt-5 border-t border-ink/10 pt-4">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-medium">Complete the set</p>
                    <p className="text-[0.85rem] text-ink-soft">
                      Bundle all {pieces.length} · save 10%
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[0.85rem] text-ink-soft line-through">{inr(full)}</p>
                    <p className="display text-2xl text-peacock-600">{inr(bundle)}</p>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => addMany(look.slugs, `${look.name} added`)}
                    className="btn btn-primary flex-1 justify-center !pl-5"
                  >
                    Add full set
                    <span className="btn-chip">
                      <Bag />
                    </span>
                  </button>
                  <button
                    onClick={() => look.slugs.forEach((s) => !isWished(s) && toggleWish(s))}
                    aria-label="Save the whole set"
                    className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full border border-ink/14 transition-colors duration-300 hover:border-kempu-500 hover:text-kempu-500"
                  >
                    <Heart />
                  </button>
                </div>

                <Link
                  href="/shop"
                  className="mt-3 flex items-center justify-center gap-2 text-[0.88rem] text-ink-soft underline underline-offset-4 transition-colors hover:text-peacock-600"
                >
                  Or build your own set
                  <Arrow />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
