"use client";

import Link from "next/link";
import { motion, AnimatePresence, MotionConfig, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Ticker } from "../Ticker";
import { Arrow } from "../Icons";
import { BRAND, HERO_LINES } from "@/lib/site";
import { asset } from "@/lib/asset";

/** the showroom film's length; the headline changes once per equal share of it.
    Phones play the shorter model film, so there the same share runs on a timer. */
const FILM = 23.1;
const SHARE = FILM / HERO_LINES.length;

/** the client's own footage: Deepthi wearing the Designer Haram, from the
    Viswa Designers YouTube channel, cut and graded for the hero */
const MODEL = { src: asset("/hero/model.mp4"), poster: asset("/hero/model-poster.jpg") };
const MACRO = { src: asset("/hero/macro.mp4"), poster: asset("/hero/macro-poster.jpg") };

/** the curtain in Intro.tsx is fully open at ~2.45s; the shoot walks in just behind it */
const ENTRY = 1.75;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();

  const [line, setLine] = useState(0);
  const [playing, setPlaying] = useState(true);
  /* phones get the model film full-bleed; the showroom is too wide to read there */
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  /* the shoot frame rises faster than the film and tips back as you scroll on */
  const archY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const archRotate = useTransform(scrollYProgress, [0, 1], [0, -4]);
  const archScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const insetY = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]);

  /* "Reduce motion" is a real preference, so the film holds on its first frame
     — but the control below still lets anyone start it. */
  useEffect(() => {
    if (!reduced) return;
    video.current?.pause();
    ref.current?.querySelectorAll("video").forEach((el) => el.pause());
  }, [reduced]);

  /* phones: the headline keeps the desktop cadence while the model film plays */
  useEffect(() => {
    if (!narrow || !playing) return;
    const id = window.setInterval(
      () => setLine((l) => (l + 1) % HERO_LINES.length),
      SHARE * 1000,
    );
    return () => window.clearInterval(id);
  }, [narrow, playing, line]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) void v.play().catch(() => {});
    else v.pause();
  };

  const jump = (i: number) => {
    setLine(i);
    const v = video.current;
    if (v && !narrow) v.currentTime = i * SHARE + 0.1;
  };

  const current = HERO_LINES[line];

  return (
    <MotionConfig reducedMotion="user">
    <section
      ref={ref}
      id="home"
      className="relative isolate h-[100svh] min-h-[640px] overflow-hidden bg-peacock-950"
    >
      {/* the film: the showroom, the velvet, the bangles — all the brand's own */}
      <motion.div
        style={narrow ? undefined : { y, scale }}
        className="absolute inset-x-0 bottom-0 top-[84px] -z-10 lg:inset-0"
      >
        <video
          ref={video}
          className="h-full w-full object-cover object-[50%_0%] lg:object-center"
          key={narrow ? "model" : "showroom"}
          src={narrow ? MODEL.src : asset("/hero/showroom.mp4")}
          poster={narrow ? MODEL.poster : asset("/hero/showroom-poster.jpg")}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          tabIndex={-1}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => {
            if (narrow) return;
            const i = Math.min(
              HERO_LINES.length - 1,
              Math.floor(e.currentTarget.currentTime / SHARE),
            );
            if (i !== line) setLine(i);
          }}
        />
      </motion.div>

      {/* peacock grade over the warm film — this is what shifts the brand cool */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,24,20,1)_0%,rgba(4,24,20,.35)_12%,rgba(4,24,20,0)_18%,rgba(4,24,20,0)_46%,rgba(4,24,20,.45)_62%,rgba(4,24,20,.78)_82%,rgba(4,24,20,.9)_100%)] lg:bg-[linear-gradient(180deg,rgba(4,24,20,.82)_0%,rgba(6,37,31,.38)_30%,rgba(4,24,20,.52)_60%,rgba(4,24,20,.95)_100%)]"
      />
      {/* desktop only: on phones the model is the backdrop, and this would turn her skin green */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden mix-blend-color bg-[radial-gradient(120%_90%_at_20%_15%,rgba(21,122,99,.55),transparent_60%)] lg:block"
      />

      {/* the shoot: one model, the client's own film, in a temple-arch frame */}
      <div className="pointer-events-none absolute inset-0 z-[5] mx-auto hidden max-w-[1400px] px-6 lg:block">
        <motion.figure
          style={{ y: archY, rotate: archRotate, scale: archScale }}
          className="pointer-events-auto absolute right-6 top-[15vh] h-[min(68vh,640px)] w-[min(24vw,380px)] min-w-[300px] origin-bottom xl:right-10"
        >
          {/* gold arch, revealed upward like a curtain lifting off the shoot */}
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0% round 999px 999px 18px 18px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 999px 999px 18px 18px)" }}
            transition={{ duration: 1.25, delay: ENTRY, ease: [0.76, 0, 0.24, 1] }}
            className="relative h-full w-full rounded-t-full rounded-b-[18px] bg-[linear-gradient(160deg,#f2dca4,#c79a3e_45%,#816020)] p-[5px] shadow-[0_40px_90px_-30px_rgba(0,0,0,.85),0_0_60px_-10px_rgba(217,185,106,.45)]"
          >
            <div className="relative h-full w-full overflow-hidden rounded-t-full rounded-b-[14px] bg-peacock-950">
              <motion.video
                initial={{ scale: 1.25 }}
                animate={{ scale: 1.04 }}
                transition={{ duration: 2.6, delay: ENTRY, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover object-[50%_20%]"
                src={MODEL.src}
                poster={MODEL.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label="Deepthi Virat wearing the Viswa Designer Haram"
              />
              {/* warm studio light over a phone-shot clip */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_10%,rgba(242,220,164,.22),transparent_60%),linear-gradient(180deg,transparent_55%,rgba(4,24,20,.85))]" />
              <div className="pointer-events-none absolute inset-[10px] rounded-t-full rounded-b-[10px] border border-gold-200/35" />
            </div>
          </motion.div>

          <motion.figcaption
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: ENTRY + 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 bottom-6 text-center"
          >
            <span className="eyebrow block text-[0.62rem] text-gold-200">Designer Haram</span>
            <span className="mt-1 block text-[0.8rem] text-white/75">Worn by Deepthi Virat</span>
          </motion.figcaption>

          {/* the macro: the Lakshmi pendant up close, in a round gold loupe */}
          <motion.div
            style={{ y: insetY }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: ENTRY + 0.75, ease: [0.34, 1.56, 0.64, 1] }}
            className="absolute -left-[24%] top-[44%] h-[clamp(130px,11vw,176px)] w-[clamp(130px,11vw,176px)] rounded-full bg-[linear-gradient(160deg,#f2dca4,#c79a3e_45%,#816020)] p-[4px] shadow-[0_24px_50px_-18px_rgba(0,0,0,.9)]"
          >
            <video
              className="h-full w-full rounded-full object-cover"
              src={MACRO.src}
              poster={MACRO.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden
              tabIndex={-1}
            />
            <span className="eyebrow absolute -bottom-7 right-[50%] hidden whitespace-nowrap xl:block text-[0.58rem] text-gold-200/90">
              Kempu · Pure goldsheet
            </span>
          </motion.div>
        </motion.figure>
      </div>

      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 pb-[108px] sm:pb-[120px] lg:pr-[min(34vw,520px)]"
      >
        <motion.span
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="eyebrow mb-7 hidden w-fit sm:inline-flex rounded-full border border-gold-400/35 bg-peacock-950/55 px-5 py-2.5 text-gold-200 backdrop-blur-md"
        >
          <span className="mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-gold-400" />
          {BRAND.tagline}
        </motion.span>

        {/* the headline turns over with the film, the way the reference does */}
        <div className="relative min-h-[clamp(10.8rem,46vw,19.2rem)] sm:min-h-[clamp(7.2rem,20.5vw,19.2rem)] lg:min-h-[clamp(7.2rem,12.6vw,14rem)]">
          <AnimatePresence mode="wait">
            <motion.h1
              key={current.lead}
              initial={{ opacity: 0, y: 26, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -18, filter: "blur(6px)" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="display absolute inset-x-0 top-0 max-w-[16ch] text-[clamp(3.1rem,9.2vw,8.4rem)] text-white lg:text-[clamp(3.2rem,5.6vw,6.2rem)]"
            >
              {current.lead}
              <br />
              <span className="text-gold-300">{current.accent}</span>
            </motion.h1>
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="hidden max-w-[54ch] text-[1.06rem] leading-relaxed text-white/85 sm:block"
        >
          Viswa Designers builds 24K goldsheet jewellery over a copper core — temple harams, kempu
          buttalu and everyday chains that carry the look of an heirloom without the weight or the
          price of one.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 flex flex-wrap items-center gap-3 sm:mt-9"
        >
          <Link href="#style-the-set" className="btn btn-primary">
            Style the Set
            <span className="btn-chip">
              <Arrow />
            </span>
          </Link>
          <Link href="#the-rail" className="btn btn-light max-sm:hidden">
            Browse the Rail
            <span className="btn-chip">
              <Arrow />
            </span>
          </Link>

          {/* which scene you are on, and a way to hold the film still */}
          <span className="ml-auto flex items-center gap-4">
            <span className="hidden items-center gap-2 sm:flex">
              {HERO_LINES.map((l, i) => (
                <button
                  key={l.lead}
                  type="button"
                  onClick={() => jump(i)}
                  aria-label={`Scene ${i + 1}: ${l.lead} ${l.accent}`}
                  aria-current={i === line}
                  className={`h-[3px] rounded-full transition-all duration-500 ${
                    i === line ? "w-9 bg-gold-400" : "w-4 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </span>
            <button
              type="button"
              onClick={toggle}
              aria-pressed={!playing}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white/80 backdrop-blur-md transition-colors duration-300 hover:border-gold-400 hover:text-gold-300"
            >
              <span className="sr-only">{playing ? "Pause the film" : "Play the film"}</span>
              {playing ? (
                <svg width="11" height="13" viewBox="0 0 11 13" aria-hidden>
                  <rect width="3.4" height="13" rx="1" fill="currentColor" />
                  <rect x="7.6" width="3.4" height="13" rx="1" fill="currentColor" />
                </svg>
              ) : (
                <svg width="12" height="13" viewBox="0 0 12 13" aria-hidden>
                  <path d="M1 1.2 11 6.5 1 11.8Z" fill="currentColor" />
                </svg>
              )}
            </button>
          </span>
        </motion.div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <Ticker />
      </div>
    </section>
    </MotionConfig>
  );
}
