"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { REELS } from "@/lib/site";
import { clamp, wrap } from "@/lib/format";
import { ArrowLeft, ArrowRight, Close, Pause, Play } from "../Icons";

const DURATION = 5200;

export function MuseReels() {
  const [index, setIndex] = useState(2);
  const [playing, setPlaying] = useState(true);
  const [full, setFull] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const raf = useRef<number>(0);
  const start = useRef(0);

  const n = REELS.length;
  const go = useCallback((d: number) => {
    setIndex((i) => wrap(i + d, n));
    setProgress(0);
    start.current = performance.now();
  }, [n]);

  // gold progress bar on the centre reel; advances when it fills
  useEffect(() => {
    if (!playing || full !== null) {
      cancelAnimationFrame(raf.current);
      return;
    }
    start.current = performance.now() - progress * DURATION;
    const tick = (t: number) => {
      const p = (t - start.current) / DURATION;
      if (p >= 1) {
        setIndex((i) => wrap(i + 1, n));
        setProgress(0);
        start.current = t;
      } else {
        setProgress(p);
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, index, full, n]);

  useEffect(() => {
    if (full === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFull(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [full]);

  return (
    <section className="relative overflow-hidden bg-white px-6 pb-28 pt-10">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow eyebrow-rule mb-5 block w-fit text-ink-soft">
              The Muse Reels
            </span>
            <h2 className="display text-[clamp(2.4rem,6vw,4.9rem)]">
              Gold, <span className="grad-brand">in motion.</span>
            </h2>
          </motion.div>

          <div className="flex items-start gap-6">
            <p className="max-w-[36ch] text-ink-soft lg:text-right">
              Five pieces filmed the way they are actually worn — lamp rooms, temple lanes, a
              morning by the Godavari. Tap the centre reel to open it.
            </p>
            <div className="flex shrink-0 gap-2">
              <Ctrl onClick={() => go(-1)} label="Previous reel">
                <ArrowLeft />
              </Ctrl>
              <Ctrl
                onClick={() => setPlaying((p) => !p)}
                label={playing ? "Pause" : "Play"}
                solid
              >
                {playing ? <Pause /> : <Play width={16} height={16} />}
              </Ctrl>
              <Ctrl onClick={() => go(1)} label="Next reel">
                <ArrowRight />
              </Ctrl>
            </div>
          </div>
        </div>
      </div>

      {/* the 3D arc */}
      <div
        className="relative mx-auto h-[clamp(380px,46vw,520px)] max-w-[1600px]"
        style={{ perspective: "1500px" }}
      >
        {REELS.map((r, i) => {
          let d = i - index;
          if (d > n / 2) d -= n;
          if (d < -n / 2) d += n;
          const abs = Math.abs(d);
          const centre = d === 0;

          return (
            <button
              key={r.n}
              type="button"
              onClick={() => (centre ? setFull(i) : setIndex(i))}
              aria-label={centre ? `Open ${r.title} full screen` : `Go to ${r.title}`}
              className="absolute left-1/2 top-1/2 block w-[clamp(168px,17vw,230px)] origin-center text-left"
              style={{
                transform: `translate(-50%,-50%) translateX(${d * 92}%) translateY(${
                  abs * 22
                }px) rotateY(${d * -27}deg) scale(${1 - abs * 0.11})`,
                transformStyle: "preserve-3d",
                zIndex: 20 - abs,
                opacity: clamp(1 - abs * 0.22, 0, 1),
                filter: `blur(${abs * 0.9}px) brightness(${1 - abs * 0.1})`,
                transition: "all .7s cubic-bezier(.22,1,.36,1)",
              }}
            >
              <span className="relative block aspect-[9/16] overflow-hidden rounded-[22px] bg-peacock-900 shadow-[0_44px_80px_-38px_rgba(4,24,20,.75)]">
                <Image
                  src={r.image}
                  alt=""
                  fill
                  sizes="230px"
                  className="object-cover"
                  draggable={false}
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,24,20,.5)_0%,transparent_28%,transparent_48%,rgba(4,24,20,.88)_100%)]"
                />

                {/* top chips */}
                <span className="absolute inset-x-3 top-3 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 rounded-full bg-peacock-950/60 px-2.5 py-1 text-[0.58rem] font-bold tracking-[0.12em] text-white backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-kempu-400" />
                    {r.n}
                  </span>
                  <span className="rounded-full bg-peacock-950/60 px-2.5 py-1 text-[0.6rem] font-semibold text-white backdrop-blur-sm">
                    {r.duration}
                  </span>
                </span>

                {/* centre play */}
                {centre && (
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-white/90 pl-0.5 text-peacock-800 shadow-xl">
                      <Play />
                    </span>
                  </span>
                )}

                {/* caption */}
                <span className="absolute inset-x-0 bottom-0 p-4">
                  <span className="block text-[0.58rem] font-bold uppercase tracking-[0.18em] text-gold-300">
                    {r.kind}
                  </span>
                  <span className="display mt-1 block text-[1.18rem] leading-tight text-white">
                    {r.title}
                  </span>
                  <span className="mt-0.5 block text-[0.76rem] text-white/65">{r.place}</span>

                  {centre && (
                    <span className="mt-3 block h-[3px] w-full overflow-hidden rounded-full bg-white/25">
                      <span
                        className="block h-full rounded-full bg-[linear-gradient(90deg,#e8cc8f,#c79a3e)]"
                        style={{ width: `${progress * 100}%` }}
                      />
                    </span>
                  )}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* full screen */}
      <AnimatePresence>
        {full !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[75] grid place-items-center bg-peacock-950/95 px-5 backdrop-blur-lg"
            onClick={() => setFull(null)}
            role="dialog"
            aria-modal="true"
            aria-label={REELS[full].title}
          >
            <button
              onClick={() => setFull(null)}
              aria-label="Close reel"
              className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full border border-gold-400/35 text-gold-200"
            >
              <Close />
            </button>
            <motion.div
              initial={{ scale: 0.92, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative aspect-[9/16] h-[min(86vh,760px)] overflow-hidden rounded-[26px] bg-peacock-900"
            >
              <Image src={REELS[full].image} alt="" fill sizes="430px" className="object-cover" />
              <span
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(4,24,20,.9))]"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-gold-300">
                  {REELS[full].kind}
                </p>
                <p className="display mt-1 text-2xl text-white">{REELS[full].title}</p>
                <p className="text-sm text-white/65">{REELS[full].place}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Ctrl({
  children,
  onClick,
  label,
  solid,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
  solid?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`grid h-12 w-12 place-items-center rounded-full border transition-all duration-300 ${
        solid
          ? "border-ink bg-ink text-white hover:bg-peacock-600 hover:border-peacock-600"
          : "border-ink/14 hover:border-peacock-600 hover:text-peacock-600"
      }`}
    >
      {children}
    </button>
  );
}
