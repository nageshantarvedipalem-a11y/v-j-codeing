"use client";

import { motion } from "motion/react";

export function SectionHead({
  eyebrow,
  lead,
  accent,
  note,
  dark = false,
  center = false,
}: {
  eyebrow: string;
  lead: string;
  accent?: string;
  note?: string;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <div
      className={`mb-12 gap-8 ${
        center
          ? "flex flex-col items-center text-center"
          : "flex flex-col lg:flex-row lg:items-end lg:justify-between"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={center ? "flex flex-col items-center" : ""}
      >
        <span className={`eyebrow eyebrow-rule mb-5 block w-fit ${dark ? "text-gold-300" : "text-ink-soft"}`}>
          {eyebrow}
        </span>
        <h2
          className={`display text-[clamp(2.4rem,6vw,4.9rem)] ${dark ? "text-white" : "text-ink"}`}
        >
          {lead} {accent && <span className="grad-brand">{accent}</span>}
        </h2>
      </motion.div>

      {note && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className={`max-w-[38ch] text-[1.02rem] leading-relaxed ${
            center ? "text-center" : "lg:text-right"
          } ${dark ? "text-gold-100/65" : "text-ink-soft"}`}
        >
          {note}
        </motion.p>
      )}
    </div>
  );
}
