"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import { PRODUCTS } from "@/lib/catalog";
import { BRAND } from "@/lib/site";
import { Arrow, Play, Sound } from "../Icons";

/**
 * Drop a brand film at /public/film/muse.mp4 and it plays inline.
 * Until then the frame shows the poster and the play button opens
 * the brand's YouTube channel.
 */
const FILM_SRC = "";

const colA = PRODUCTS.filter((p) => p.images.length).slice(4, 10);
const colB = PRODUCTS.filter((p) => p.images.length).slice(20, 26);
const poster = PRODUCTS.filter((p) => p.bridal)[0] ?? PRODUCTS[0];

export function MuseFilm() {
  const [muted, setMuted] = useState(true);
  const video = useRef<HTMLVideoElement>(null);

  const toggleSound = () => {
    setMuted((m) => {
      if (video.current) video.current.muted = !m;
      return !m;
    });
  };

  return (
    <section id="the-muse" className="relative overflow-hidden bg-white px-6 py-24">
      <div className="relative mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,210px)_1fr_minmax(0,210px)]">
        <ScrollColumn items={colA} dir="up" className="hidden lg:block" />

        <div className="mx-auto w-full max-w-[860px] text-center">
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="eyebrow eyebrow-rule mb-5 inline-flex text-ink-soft"
          >
            The Muse Film
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="display mb-8 text-[clamp(2.4rem,6vw,4.6rem)]"
          >
            Feel the <span className="grad-brand">weight</span>
          </motion.h2>

          {/* gold frame with corner brackets */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative p-3"
          >
            <Bracket className="left-0 top-0" />
            <Bracket className="right-0 top-0 rotate-90" />
            <Bracket className="bottom-0 right-0 rotate-180" />
            <Bracket className="bottom-0 left-0 -rotate-90" />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-3 border border-gold-400/55"
            />

            <div className="group relative aspect-video overflow-hidden rounded-[6px] bg-peacock-900">
              {FILM_SRC ? (
                <video
                  ref={video}
                  src={FILM_SRC}
                  poster={poster.images[0]}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <>
                  <Image
                    src={poster.images[0]}
                    alt="Viswa Designers brand film"
                    fill
                    sizes="(max-width:1024px) 92vw, 860px"
                    className="object-cover transition-transform duration-[6s] ease-out group-hover:scale-105"
                  />
                  <span aria-hidden className="absolute inset-0 bg-peacock-950/25" />
                  <a
                    href={BRAND.youtube}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="Watch the Viswa Designers film on YouTube"
                    className="absolute inset-0 grid place-items-center"
                  >
                    <span className="grid h-[72px] w-[72px] place-items-center rounded-full bg-white/92 pl-1 text-peacock-800 shadow-2xl transition-transform duration-400 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110">
                      <Play width={26} height={26} />
                    </span>
                  </a>
                </>
              )}

              <button
                onClick={toggleSound}
                className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-peacock-950/55 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md transition-colors hover:bg-peacock-950/80"
              >
                <Sound muted={muted} />
                Sound {muted ? "off" : "on"}
              </button>
            </div>
          </motion.div>

          <Link href="/shop" className="btn btn-primary mt-9">
            Purchase the Collection
            <span className="btn-chip">
              <Arrow />
            </span>
          </Link>
        </div>

        <ScrollColumn items={colB} dir="down" className="hidden lg:block" />
      </div>
    </section>
  );
}

function Bracket({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`pointer-events-none absolute h-9 w-9 ${className}`}>
      <span className="absolute left-0 top-0 h-full w-[2px] bg-gold-500" />
      <span className="absolute left-0 top-0 h-[2px] w-full bg-gold-500" />
    </span>
  );
}

function ScrollColumn({
  items,
  dir,
  className = "",
}: {
  items: typeof PRODUCTS;
  dir: "up" | "down";
  className?: string;
}) {
  const doubled = [...items, ...items];
  return (
    <div className={`fade-y h-[620px] overflow-hidden ${className}`} aria-hidden>
      <div className={dir === "up" ? "col-up" : "col-down"}>
        {doubled.map((p, i) => (
          <div
            key={p.slug + i}
            className="relative mb-4 aspect-[3/3.7] w-full overflow-hidden rounded-2xl bg-ivory-200"
          >
            <Image src={p.images[0]} alt="" fill sizes="210px" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
