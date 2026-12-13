"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { GROUPS, PRODUCTS, type Product } from "@/lib/catalog";
import { inr, wrap } from "@/lib/format";
import { useStore } from "@/lib/store";
import { SectionHead } from "../SectionHead";
import { ArrowLeft, ArrowRight, Close, Heart } from "../Icons";

/** a brass hook + the loop it hangs by */
function Hook({ hovered }: { hovered: boolean }) {
  return (
    <svg
      viewBox="0 0 40 46"
      width="34"
      height="40"
      aria-hidden
      className="mx-auto block"
      style={{
        transition: "transform .45s cubic-bezier(.22,1,.36,1)",
        transform: hovered ? "translateY(-5px)" : "none",
      }}
    >
      <defs>
        <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f2dca4" />
          <stop offset="45%" stopColor="#c79a3e" />
          <stop offset="100%" stopColor="#816020" />
        </linearGradient>
      </defs>
      <path
        d="M20 6c-4 0-6.5 2.6-6.5 5.6 0 2.6 1.8 4 3.4 4.9"
        fill="none"
        stroke="url(#brass)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M20 16c-5.5 2.4-9 6.2-9 10.4C11 33 15 38 20 38s9-5 9-11.6c0-4.2-3.5-8-9-10.4Z"
        fill="none"
        stroke="url(#brass)"
        strokeWidth="2.4"
      />
    </svg>
  );
}

export function TheRail() {
  const [filter, setFilter] = useState("all");
  const [hover, setHover] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);

  const chips = useMemo(
    () => [
      { slug: "all", label: "All pieces", count: PRODUCTS.length },
      ...GROUPS.map((g) => ({
        slug: g.slug,
        label: g.label,
        count: PRODUCTS.filter((p) => p.group === g.slug).length,
      })).filter((c) => c.count > 0),
    ],
    [],
  );

  const items = useMemo(() => {
    const pool = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.group === filter);
    return pool.slice(0, 10);
  }, [filter]);

  const shown = hover !== null ? items[hover] : null;

  return (
    <section id="the-rail" className="relative overflow-hidden bg-ivory px-6 py-24">
      <div className="mx-auto max-w-[1500px]">
        <SectionHead
          center
          eyebrow="The Collection"
          lead="Every piece,"
          accent="on the rail."
          note="Hover a hook to bring the piece forward. Tap it to lift it off the rail and look closer."
        />

        {/* filter chips */}
        <div className="no-scrollbar -mx-6 mb-14 flex gap-2.5 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
          {chips.map((c) => (
            <button
              key={c.slug}
              onClick={() => {
                setFilter(c.slug);
                setHover(null);
              }}
              data-active={filter === c.slug}
              aria-pressed={filter === c.slug}
              className="chip"
            >
              {c.label}
              <span className="chip-count">{c.count}</span>
            </button>
          ))}
        </div>

        {/* the rail */}
        <div className="relative">
          {/* chrome rod */}
          <div className="relative z-0 mx-auto h-[10px] w-full max-w-[1340px]">
            <div className="absolute inset-x-0 top-1/2 h-[7px] -translate-y-1/2 rounded-full bg-[linear-gradient(180deg,#fdfdfd,#c6ccca_42%,#8e9896_60%,#e9eeec)] shadow-[0_2px_8px_rgba(0,0,0,.18)]" />
            <span className="absolute -left-2 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_32%_30%,#fff,#aab3b1_55%,#6f7a78)]" />
            <span className="absolute -right-2 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_32%_30%,#fff,#aab3b1_55%,#6f7a78)]" />
          </div>

          {/* hanging pieces */}
          <ul className="no-scrollbar relative z-10 -mt-[18px] flex gap-3 overflow-x-auto pb-8 pt-0 sm:justify-center sm:overflow-visible">
            <AnimatePresence mode="popLayout" initial={false}>
              {items.map((p, i) => {
                const isHover = hover === i;
                return (
                  <motion.li
                    key={p.slug}
                    layout
                    initial={{ opacity: 0, x: 40, rotate: -4 }}
                    animate={{ opacity: 1, x: 0, rotate: 0 }}
                    exit={{ opacity: 0, x: -40, rotate: 4 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: i * 0.03 }}
                    className="shrink-0"
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setHover(i)}
                      onFocus={() => setHover(i)}
                      onMouseLeave={() => setHover((h) => (h === i ? null : h))}
                      onClick={() => setOpen(i)}
                      aria-label={`${p.name}, ${inr(p.price)}. Open details.`}
                      className="block w-[clamp(92px,9.4vw,124px)] origin-top outline-none"
                      style={{
                        transition: "transform .5s cubic-bezier(.22,1,.36,1)",
                        transform: isHover ? "translateY(-10px) scale(1.07)" : "none",
                        zIndex: isHover ? 30 : 1,
                      }}
                    >
                      <Hook hovered={isHover} />
                      <span
                        className="relative -mt-[9px] block aspect-[3/4.4] overflow-hidden rounded-b-[14px] rounded-t-[8px] bg-white"
                        style={{
                          boxShadow: isHover
                            ? "0 34px 54px -24px rgba(4,24,20,.55)"
                            : "0 14px 26px -18px rgba(4,24,20,.45)",
                          transition: "box-shadow .5s",
                        }}
                      >
                        <Image
                          src={p.images[0]}
                          alt=""
                          fill
                          sizes="130px"
                          className="object-cover"
                          style={{
                            transition: "transform .6s cubic-bezier(.22,1,.36,1)",
                            transform: isHover ? "scale(1.08)" : "none",
                          }}
                        />
                      </span>
                    </button>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>

          {/* name + price under the rail */}
          <div className="mt-2 flex h-9 items-center justify-center">
            <AnimatePresence mode="wait">
              {shown && (
                <motion.p
                  key={shown.slug}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="eyebrow !tracking-[0.2em] text-ink-soft"
                >
                  <span className="text-ink">VISWA {shown.name.toUpperCase()}</span>
                  <span className="mx-3 text-gold-500">·</span>
                  {inr(shown.price)}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ink-soft sm:flex-row sm:justify-between">
          <span>
            Explore the collection · {items.length} of{" "}
            {filter === "all" ? PRODUCTS.length : items.length} pieces
          </span>
          <Link href="/shop" className="underline underline-offset-4 hover:text-peacock-600">
            See all {PRODUCTS.length} pieces
          </Link>
        </div>
      </div>

      <RailDetail
        items={items}
        index={open}
        onClose={() => setOpen(null)}
        onStep={(d) => setOpen((o) => (o === null ? null : wrap(o + d, items.length)))}
      />
    </section>
  );
}

/* ------------------------------------------------------------------ */

function RailDetail({
  items,
  index,
  onClose,
  onStep,
}: {
  items: Product[];
  index: number | null;
  onClose: () => void;
  onStep: (d: number) => void;
}) {
  const p = index === null ? null : items[index];

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, onClose, onStep]);

  return (
    <AnimatePresence>
      {p && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label={p.name}
          className="fixed inset-0 z-[70] grid place-items-center bg-ivory/80 px-5 backdrop-blur-xl"
          onClick={onClose}
        >
          <button
            onClick={onClose}
            className="eyebrow absolute right-6 top-6 flex items-center gap-2 text-ink transition-colors hover:text-peacock-600"
          >
            Close <Close />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onStep(-1);
            }}
            aria-label="Previous piece"
            className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-ink/14 bg-white/80 transition-colors hover:border-peacock-600 hover:text-peacock-600 sm:left-10"
          >
            <ArrowLeft />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStep(1);
            }}
            aria-label="Next piece"
            className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-ink/14 bg-white/80 transition-colors hover:border-peacock-600 hover:text-peacock-600 sm:right-10"
          >
            <ArrowRight />
          </button>

          <DetailCard key={p.slug} p={p} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */

/* One piece on the hook. Rendered with key={p.slug}, so stepping to the next
   piece mounts a fresh card with its size and view already cleared. */
function DetailCard({ p }: { p: Product }) {
  const [size, setSize] = useState<string | null>(null);
  const [view, setView] = useState(0);
  const { add, toggleWish, isWished } = useStore();

  return (
        <motion.div
          key={p.slug}
          initial={{ opacity: 0, y: 26, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14, scale: 0.98 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-[420px] text-center"
        >
          <Hook hovered />
          <div className="relative -mt-2 mx-auto aspect-[3/3.6] w-full overflow-hidden rounded-2xl bg-white shadow-[0_60px_90px_-40px_rgba(4,24,20,.6)]">
            <Image
              src={p.images[Math.min(view, p.images.length - 1)]}
              alt={p.name}
              fill
              sizes="420px"
              className="object-cover"
            />
          </div>

          <h3 className="eyebrow mt-6 !text-[0.84rem] !tracking-[0.2em]">
            VISWA {p.name.toUpperCase()}
          </h3>
          <p className="mt-1.5 text-lg font-semibold text-peacock-600">{inr(p.price)}</p>

          {/* front / back */}
          <div className="mx-auto mt-4 flex w-fit rounded-full border border-ink/12 bg-white p-1">
            {["Front", "Back"].map((v, i) => (
              <button
                key={v}
                onClick={() => setView(i)}
                disabled={i >= p.images.length}
                className={`rounded-full px-5 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 disabled:opacity-35 ${
                  view === i ? "bg-ink text-white" : "text-ink-soft"
                }`}
              >
                {v}
              </button>
            ))}
          </div>

          {/* sizes */}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {p.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`min-w-[52px] rounded-full border px-3 py-2 text-[0.82rem] transition-colors duration-300 ${
                  size === s
                    ? "border-peacock-600 bg-peacock-600 text-gold-200"
                    : "border-ink/14 bg-white hover:border-gold-500"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-center gap-2.5">
            <button
              disabled={!size}
              onClick={() => size && add(p.slug, { size })}
              className={`btn !pl-7 ${size ? "btn-primary" : "cursor-not-allowed bg-ivory-200 text-ink-soft"}`}
            >
              {size ? "Add to bag" : "Select a size"}
            </button>
            <button
              onClick={() => toggleWish(p.slug)}
              aria-label={`${isWished(p.slug) ? "Remove from" : "Save to"} wishlist`}
              aria-pressed={isWished(p.slug)}
              className={`grid h-[52px] w-[52px] place-items-center rounded-full border transition-colors duration-300 ${
                isWished(p.slug)
                  ? "border-kempu-500 bg-kempu-500 text-white"
                  : "border-ink/14 bg-white hover:border-kempu-500 hover:text-kempu-500"
              }`}
            >
              <Heart filled={isWished(p.slug)} />
            </button>
          </div>

          <Link
            href={`/product/${p.slug}`}
            className="mt-5 inline-block text-[0.78rem] font-semibold uppercase tracking-[0.16em] underline underline-offset-4 hover:text-peacock-600"
          >
            See availability
          </Link>
        </motion.div>
  );
}
