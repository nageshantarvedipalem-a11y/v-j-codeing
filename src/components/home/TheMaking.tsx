"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { PILLARS, STORY, BRAND } from "@/lib/site";
import { PRODUCTS } from "@/lib/catalog";
import { Arrow } from "../Icons";

const STEPS = [
  { n: "01", t: "Copper core", b: "A high-quality copper base is drawn and shaped to the design." },
  { n: "02", t: "24K goldsheet", b: "Pure gold sheet is bonded over the core, by hand, panel by panel." },
  { n: "03", t: "Stone setting", b: "Kempu, pearl and emerald stones are set and checked one at a time." },
  { n: "04", t: "Final polish", b: "Antique or bright finish, then a last look before it is boxed." },
];

const shot = PRODUCTS.filter((p) => p.bestSeller);

export function TheMaking() {
  return (
    <section id="the-making" className="relative overflow-hidden bg-peacock-900 px-6 py-28 text-gold-100">
      {/* soft peacock light */}
      <span
        aria-hidden
        className="pointer-events-none absolute -left-[12%] top-[-10%] h-[520px] w-[520px] rounded-full bg-peacock-500/25 blur-[130px]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-[8%] bottom-[-14%] h-[480px] w-[480px] rounded-full bg-gold-500/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1400px]">
        {/* --- the four steps --- */}
        <motion.span
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="eyebrow eyebrow-rule mb-5 block w-fit text-gold-300"
        >
          How it is made
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
          className="display max-w-[18ch] text-[clamp(2.3rem,5.6vw,4.4rem)] text-white"
        >
          Gold over copper, <span className="grad-gold">finished by hand.</span>
        </motion.h2>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-gold-400/15 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-peacock-900 p-7 transition-colors duration-500 hover:bg-peacock-800"
            >
              <span className="display block text-[2.6rem] text-gold-400/35 transition-colors duration-500 group-hover:text-gold-400/70">
                {s.n}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-white">{s.t}</h3>
              <p className="mt-2 text-[0.94rem] leading-relaxed text-gold-100/60">{s.b}</p>
            </motion.li>
          ))}
        </ul>

        {/* --- the story --- */}
        <div className="mt-24 grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow mb-4 block text-gold-300">{STORY.eyebrow}</span>
            <h3 className="display text-[clamp(2rem,4.2vw,3.2rem)] text-white">{STORY.title}</h3>
            {STORY.paras.map((p) => (
              <p key={p.slice(0, 24)} className="mt-5 text-[1.02rem] leading-relaxed text-gold-100/70">
                {p}
              </p>
            ))}
            <p className="mt-6 text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-gold-300">
              {STORY.sign}
            </p>
            <Link href="/about" className="btn btn-gold mt-8">
              Read the full story
              <span className="btn-chip">
                <Arrow />
              </span>
            </Link>
          </motion.div>

          {/* collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="grid gap-4">
              <Shot p={shot[0]} ratio="aspect-[4/5]" />
              <Shot p={shot[1]} ratio="aspect-square" />
            </div>
            <div className="grid gap-4 pt-10">
              <Shot p={shot[2]} ratio="aspect-square" />
              <Shot p={shot[3]} ratio="aspect-[4/5]" />
            </div>
          </motion.div>
        </div>

        {/* --- pillars + the number --- */}
        <div className="mt-24 grid gap-10 lg:grid-cols-[auto_1fr] lg:items-center">
          <div className="shrink-0">
            <p className="display text-[clamp(3.6rem,9vw,7rem)] leading-none text-white">
              {BRAND.customers}
            </p>
            <p className="eyebrow mt-3 text-gold-300">Happy customers, and counting</p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {PILLARS.map((p, i) => (
              <motion.li
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.06 }}
                className="rounded-2xl border border-gold-400/18 p-5"
              >
                <h4 className="font-semibold text-white">{p.title}</h4>
                <p className="mt-1.5 text-[0.93rem] leading-relaxed text-gold-100/60">{p.body}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Shot({ p, ratio }: { p: (typeof PRODUCTS)[number]; ratio: string }) {
  if (!p) return null;
  return (
    <div className={`relative ${ratio} overflow-hidden rounded-2xl bg-peacock-800`}>
      <Image src={p.images[0]} alt={p.name} fill sizes="300px" className="object-cover" />
    </div>
  );
}
