"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Logo } from "./Logo";

/* The opening beat: two lengths of peacock silk, zari-bordered, holding the
   mark — then they draw apart and the film behind them is already running.
   Rendered on the server too, so there is nothing to mismatch on hydration. */

const SILK =
  "linear-gradient(103deg,#041814 0%,#0a3a30 26%,#0e5244 52%,#07271f 74%,#041814 100%)";

/* the fold striations that make flat colour read as cloth */
const FOLDS =
  "repeating-linear-gradient(97deg,rgba(0,0,0,.34) 0px,rgba(0,0,0,.34) 1px,rgba(255,255,255,.028) 3px,rgba(0,0,0,0) 15px,rgba(0,0,0,.26) 29px)";

/* the woven gold border down the meeting edge */
const ZARI =
  "repeating-linear-gradient(180deg,#e8cc8f 0px,#c79a3e 4px,#8a6626 7px,#e8cc8f 11px)";

export function Intro() {
  const reduced = useReducedMotion();
  const [gone, setGone] = useState(false);
  if (gone) return null;

  // with "reduce motion" on, the curtain is simply never in the way
  const t = reduced ? 0 : 1;
  const open = { duration: 1.15 * t, delay: 1.3 * t, ease: [0.76, 0, 0.24, 1] as const };

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[200] overflow-hidden">
      {([-1, 1] as const).map((dir) => (
        <motion.span
          key={dir}
          initial={{ x: 0 }}
          animate={{ x: `${dir * 101}%` }}
          transition={open}
          onAnimationComplete={() => {
            if (dir === 1) setGone(true);
          }}
          className="absolute inset-y-0 block w-[50.4%]"
          style={{
            [dir === -1 ? "left" : "right"]: 0,
            backgroundImage: `${FOLDS},${SILK}`,
            boxShadow: "inset 0 0 90px 10px rgba(0,0,0,.55)",
          }}
        >
          {/* zari edge where the two lengths meet */}
          <span
            className="absolute inset-y-0 block w-[7px] opacity-90"
            style={{
              [dir === -1 ? "right" : "left"]: 0,
              backgroundImage: ZARI,
              boxShadow: "0 0 18px rgba(217,185,106,.55)",
            }}
          />
        </motion.span>
      ))}

      {/* the mark, lit for a beat and gone before the silk moves */}
      <motion.span
        className="absolute inset-0 grid place-items-center"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.94, 1, 1, 1.05] }}
        transition={{ duration: 1.9 * t, times: [0, 0.4, 0.74, 1], ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="scale-[1.9] sm:scale-[2.4]">
          <Logo />
        </span>
        <motion.span
          className="absolute mt-[128px] block h-px bg-gold-400/70 sm:mt-[160px]"
          initial={{ width: 0 }}
          animate={{ width: "clamp(120px,22vw,280px)" }}
          transition={{ duration: 1.1 * t, delay: 0.25 * t, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.span>
    </div>
  );
}
