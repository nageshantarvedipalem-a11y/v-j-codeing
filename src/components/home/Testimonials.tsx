"use client";

import { motion } from "motion/react";
import { TESTIMONIALS } from "@/lib/site";
import { SectionHead } from "../SectionHead";

export function Testimonials() {
  return (
    <section className="bg-ivory px-6 py-24">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead
          eyebrow="In their words"
          lead="Worn, and"
          accent="worn again."
          note="Three of the fifty thousand. Reviews as they were left on the store."
        />

        <ul className="grid gap-5 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.li
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col rounded-3xl border border-ink/8 bg-white p-7"
            >
              <span aria-hidden className="display text-5xl leading-none text-gold-400">
                &ldquo;
              </span>
              <p className="mt-3 flex-1 text-[1.04rem] leading-relaxed">{t.quote}</p>
              <div className="mt-6 flex items-center gap-3 border-t border-ink/8 pt-5">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-peacock-600 text-[0.95rem] font-bold text-gold-200">
                  {t.name[0]}
                </span>
                <span>
                  <span className="block font-semibold">{t.name}</span>
                  <span className="block text-[0.86rem] text-ink-soft">{t.place}</span>
                </span>
                <span className="ml-auto text-gold-500" aria-label="5 out of 5">
                  ★★★★★
                </span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
