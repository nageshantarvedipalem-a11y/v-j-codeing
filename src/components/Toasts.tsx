"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "@/lib/store";
import { Check } from "./Icons";

export function Toasts() {
  const { toasts } = useStore();
  return (
    <div
      className="pointer-events-none fixed bottom-5 left-1/2 z-[80] flex w-[min(92vw,380px)] -translate-x-1/2 flex-col gap-2"
      aria-live="polite"
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-center gap-3 rounded-2xl bg-peacock-900 p-2.5 pr-5 shadow-[0_24px_60px_-20px_rgba(4,24,20,.9)] ring-1 ring-gold-400/25"
          >
            {t.image ? (
              <Image
                src={t.image}
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 rounded-xl object-cover"
              />
            ) : (
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-400 text-peacock-900">
                <Check />
              </span>
            )}
            <span className="min-w-0">
              <span className="block text-[0.82rem] font-semibold text-gold-200">{t.title}</span>
              {t.sub && (
                <span className="block truncate text-[0.8rem] text-gold-100/60">{t.sub}</span>
              )}
            </span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
