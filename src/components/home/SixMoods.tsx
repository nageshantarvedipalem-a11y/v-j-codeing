"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { MOODS } from "@/lib/site";
import { SectionHead } from "../SectionHead";
import { Finial } from "../Icons";

/** the gopuram silhouette, in objectBoundingBox units so one path fits any box */
export function GopuramClip() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <defs>
        <clipPath id="gopuram-clip" clipPathUnits="objectBoundingBox">
          <path d="M0,1 L0,0.455 C0,0.30 0.135,0.145 0.335,0.048 C0.425,0.011 0.468,0 0.5,0 C0.532,0 0.575,0.011 0.665,0.048 C0.865,0.145 1,0.30 1,0.455 L1,1 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function SixMoods() {
  return (
    <section id="the-archive" className="bg-white px-6 py-24 sm:py-28">
      <GopuramClip />
      <div className="mx-auto max-w-[1400px]">
        <SectionHead
          eyebrow="The Viswa Archive"
          lead="Six Moods."
          accent="One Metal"
          note="Hand-finished in Rajahmundry, worn from a quiet Tuesday to the muhurtham itself."
        />

        <ul className="mx-auto grid max-w-[340px] grid-cols-2 gap-x-4 gap-y-9 sm:max-w-[620px] sm:grid-cols-3 lg:max-w-[1150px] lg:grid-cols-6 lg:gap-x-5">
          {MOODS.map((m, i) => (
            <motion.li
              key={m.label}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href={`/collection/${m.group}`} className="group block text-center">
                <span className="relative block">
                  {/* the finial that caps the gopuram */}
                  <span className="relative z-10 -mb-2 block text-gold-500 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1.5">
                    <Finial className="mx-auto" />
                  </span>

                  <span className="relative block transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-2">
                    {/* gold arch outline */}
                    <span
                      aria-hidden
                      className="arch absolute -inset-[5px] block bg-[linear-gradient(170deg,#e8cc8f,#c79a3e_45%,#816020)] opacity-80 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    {/* the glow */}
                    <span
                      aria-hidden
                      className="arch absolute -inset-[5px] block opacity-0 shadow-[0_22px_50px_-18px_rgba(199,154,62,.95)] transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <span className="arch relative block aspect-[0.66] overflow-hidden bg-peacock-900">
                      <Image
                        src={m.image}
                        alt={m.label}
                        fill
                        sizes="(max-width:640px) 45vw, (max-width:1024px) 30vw, 15vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
                      />
                      <span
                        aria-hidden
                        className="absolute inset-0 bg-[radial-gradient(118%_74%_at_50%_26%,transparent_34%,rgba(4,24,20,.46)_100%)]"
                      />
                      <span
                        aria-hidden
                        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,37,31,.2)_0%,transparent_38%,rgba(4,24,20,.66))]"
                      />
                    </span>
                  </span>
                </span>

                <span className="eyebrow mt-5 block !tracking-[0.2em] text-ink transition-colors duration-300 group-hover:text-peacock-600">
                  {m.label}
                </span>
                <span className="mt-1.5 block text-[0.82rem] text-ink-soft">{m.note}</span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
