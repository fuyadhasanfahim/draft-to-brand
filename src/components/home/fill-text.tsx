"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

/** Outlined text that fills with colour as it is scrolled into view. */
export function FillText({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "end 0.5"],
  });
  const hidden = useTransform(scrollYProgress, [0, 1], [100, -5]);
  // Generous top and bottom, or a tight line height cuts the tail off a "y"
  const clipPath = useMotionTemplate`inset(-40% ${hidden}% -40% -5%)`;

  return (
    <span ref={ref} className={cn("relative inline-block", className)}>
      <span className="text-outline">{children}</span>
      <motion.span
        aria-hidden
        style={{ clipPath }}
        className="absolute inset-0 text-primary [-webkit-text-stroke:3px_var(--color-primary)]"
      >
        {children}
      </motion.span>
    </span>
  );
}
