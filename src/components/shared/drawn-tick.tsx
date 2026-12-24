"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** A tick drawn with the logo's stroke when it scrolls into view. */
export function DrawnTick({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 48 48"
      fill="none"
      className={cn(
        "overflow-visible drop-shadow-[0_0_8px_rgba(255,49,49,0.55)]",
        className,
      )}
    >
      <motion.path
        d="M6 27 C 11 30 15 35 18 41 C 23 26 31 14 44 6"
        stroke="#ff3131"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "0px 0px -25% 0px" }}
        transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  );
}
