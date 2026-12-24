"use client";

import { motion } from "framer-motion";
import { GlowLine } from "../shared/glow-line";

/** The logo, written out: handwritten Draft, the stroke, then a lit Brand. */
export function FooterWordmark() {
  return (
    // The wrapper triggers the reveal: a fully clipped child never counts as in view
    <motion.div
      aria-hidden
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.3 }}
      className="@container relative isolate mt-10 pb-28 select-none md:pb-14"
    >
      <div className="absolute right-0 bottom-0 -z-10 h-full w-3/5 bg-[radial-gradient(closest-side,rgba(255,49,49,0.28),transparent)]" />
      <div className="flex items-end justify-between leading-[0.8]">
        <span className="font-hand text-[20cqw] text-white/75">Draft</span>
        <GlowLine
          viewBox="0 0 560 420"
          path="M20 330 C 90 210 200 150 270 200 C 335 250 290 380 210 372 C 130 362 150 240 240 185 C 330 130 430 120 530 40"
          head="M438 40 L530 40 L498 126"
          width={24}
          delay={0.2}
          className="mb-[1cqw] -ml-[1.5cqw] w-[17cqw] shrink-0"
        />
        <span className="relative font-heading text-[15.6cqw] font-extrabold tracking-[-0.05em]">
          <span className="text-outline [--outline-fill:var(--color-dark)] [--outline-stroke:rgba(255,255,255,0.25)]">
            Brand
          </span>
          <motion.span
            className="absolute inset-0 [text-shadow:0_0_0.35em_rgba(255,49,49,0.55)]"
            variants={{
              hidden: { clipPath: "inset(-60% 130% -60% -30%)" },
              shown: { clipPath: "inset(-60% -30% -60% -30%)" },
            }}
            transition={{ duration: 1.1, delay: 1.7, ease: [0.65, 0, 0.35, 1] }}
          >
            Brand
          </motion.span>
        </span>
      </div>
    </motion.div>
  );
}
