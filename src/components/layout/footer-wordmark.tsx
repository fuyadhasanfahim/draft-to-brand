"use client";

import { motion } from "framer-motion";
import { GlowLine } from "../shared/glow-line";

/** The logo, written out: Draft, a stroke that leaves the head of its f, then a lit Brand. */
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
      <div className="relative flex items-end justify-between pt-[12cqw] leading-[0.8]">
        {/* Spans both words, so it stays on the f at every width */}
        <GlowLine
          viewBox="0 0 1040 340"
          path="M336 187 C 354 140 402 112 455 114 C 530 117 575 170 565 235 C 555 300 500 335 455 328 C 405 320 410 250 450 200 C 500 135 590 110 735 75"
          head="M625 42 L735 75 L676 174"
          width={30}
          delay={0.2}
          className="absolute bottom-0 left-0 -z-10 h-auto w-full"
        />
        {/* Opaque, so the stroke stays hidden behind the f */}
        <span className="font-hand text-[20cqw] text-[#c9caca]">Draft</span>
        <span className="relative font-heading text-[16.9cqw] font-extrabold tracking-[-0.05em]">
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
