"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import { COLOUR_CARDS } from "@/lib/site";
import { inr } from "@/lib/format";
import { useStore } from "@/lib/store";
import { Heart, Plus } from "../Icons";

export function PickAPiece() {
  const n = COLOUR_CARDS.length;

  return (
    <section id="pick-a-piece" className="overflow-hidden bg-white px-6 pb-28 pt-16">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <motion.h2
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="display text-[clamp(2.4rem,6vw,4.9rem)]"
          >
            Pick a <span className="grad-brand">Piece</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[40ch] text-ink-soft lg:text-right"
          >
            Tilt a card, press it, turn the gold over. Hit{" "}
            <span className="mx-0.5 inline-grid h-[20px] w-[20px] translate-y-[4px] place-items-center rounded-full bg-ink text-white">
              <Plus width={13} height={13} />
            </span>{" "}
            to drop a piece straight into your bag.
          </motion.p>
        </div>
      </div>

      {/* the fan — scrolls horizontally, sits on a gentle curve */}
      <div className="no-scrollbar -mx-6 overflow-x-auto px-6 pb-10 pt-8">
        <ul
          className="mx-auto flex w-max items-center gap-4 px-[6vw]"
          style={{ perspective: "1400px" }}
        >
          {COLOUR_CARDS.map((c, i) => {
            const t = n > 1 ? (i - (n - 1) / 2) / ((n - 1) / 2) : 0;
            return <Card key={c.product.slug} card={c} lift={t * t * 52} rot={t * 7} />;
          })}
        </ul>
      </div>
    </section>
  );
}

function Card({
  card,
  lift,
  rot,
}: {
  card: (typeof COLOUR_CARDS)[number];
  lift: number;
  rot: number;
}) {
  const { product, title, bg, fg } = card;
  const ref = useRef<HTMLLIElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [pressed, setPressed] = useState(false);
  const { add, toggleWish, isWished } = useStore();
  const wished = isWished(product.slug);

  const onMove = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -py * 15, y: px * 17 });
  };

  return (
    <li
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => {
        setTilt({ x: 0, y: 0 });
        setPressed(false);
      }}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      className="shrink-0"
      style={{ transform: `translateY(${lift}px)` }}
    >
      <div
        className="relative w-[clamp(210px,23vw,278px)] rounded-[30px] p-5 shadow-[0_44px_80px_-40px_rgba(4,24,20,.65)]"
        style={{
          background: bg,
          transformStyle: "preserve-3d",
          transform: `rotate(${rot}deg) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${
            pressed ? 0.965 : 1
          })`,
          transition: "transform .4s cubic-bezier(.22,1,.36,1)",
        }}
      >
        {/* dashed inner keyline, like a swatch card */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-3 rounded-[22px] border border-dashed"
          style={{ borderColor: fg, opacity: 0.28 }}
        />

        {/* the oversized condensed title, behind the piece */}
        <span
          aria-hidden
          className="display absolute inset-x-4 top-7 z-0 overflow-hidden text-center text-[clamp(1.45rem,2.5vw,2.15rem)] uppercase leading-[0.9] tracking-[-0.045em] opacity-95"
          style={{ color: fg, transform: "translateZ(10px)" }}
        >
          {title}
        </span>

        <Link
          href={`/product/${product.slug}`}
          className="relative z-10 mt-10 block aspect-square overflow-hidden rounded-[18px]"
          style={{ transform: "translateZ(42px)" }}
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            draggable={false}
            sizes="280px"
            className="object-cover drop-shadow-[0_26px_34px_rgba(0,0,0,.45)]"
          />
        </Link>

        <button
          onClick={() => toggleWish(product.slug)}
          aria-label={`${wished ? "Remove" : "Save"} ${product.name}`}
          aria-pressed={wished}
          className="absolute right-5 top-5 z-20 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-ink transition-transform duration-300 hover:scale-110"
          style={{ transform: "translateZ(58px)", color: wished ? "#c2546a" : undefined }}
        >
          <Heart filled={wished} />
        </button>

        <div
          className="relative z-10 mt-4 flex items-end justify-between"
          style={{ transform: "translateZ(34px)" }}
        >
          <div className="min-w-0">
            <p className="truncate text-[0.78rem] font-medium opacity-75" style={{ color: fg }}>
              {product.groupLabel}
            </p>
            <p className="display text-[1.15rem]" style={{ color: fg }}>
              {inr(product.price)}
            </p>
          </div>
          <button
            onClick={() => add(product.slug, { size: product.sizes[0] })}
            aria-label={`Add ${product.name} to bag`}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-300 hover:scale-110 active:scale-95"
          >
            <Plus />
          </button>
        </div>
      </div>
    </li>
  );
}
