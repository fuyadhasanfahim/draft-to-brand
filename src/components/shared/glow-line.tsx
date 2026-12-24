"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const ease = [0.65, 0, 0.35, 1] as const;

/**
 * The logo's stroke: a pencil line that turns into a lit brand line, then an
 * arrow. `pencilUntil` is the x (in viewBox units) where the pencil has faded.
 */
export function GlowLine({
  viewBox,
  path,
  head,
  width,
  pencilUntil,
  color = "#ff3131",
  glow = "#ff3131",
  delay = 0,
  className,
}: {
  viewBox: string;
  path: string;
  head: string;
  width: number;
  pencilUntil?: number;
  color?: string;
  glow?: string;
  delay?: number;
  className?: string;
}) {
  const id = useId();
  const reduced = useReducedMotion();
  const inkMask = pencilUntil ? `url(#${id}-ink)` : undefined;

  // Reduced motion changes only the timing, so server and client markup match
  const draw = (duration: number, wait: number) => ({
    initial: { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true, amount: 0.3 },
    transition: reduced
      ? { duration: 0 }
      : {
          pathLength: { duration, delay: delay + wait, ease },
          opacity: { duration: 0.01, delay: delay + wait },
        },
  });

  return (
    <svg
      aria-hidden
      viewBox={viewBox}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("overflow-visible", className)}
    >
      {pencilUntil && (
        <>
          <defs>
            <linearGradient
              id={`${id}-fade`}
              gradientUnits="userSpaceOnUse"
              x1={pencilUntil * 0.35}
              x2={pencilUntil}
            >
              <stop stopColor="#000" />
              <stop offset="1" stopColor="#fff" />
            </linearGradient>
            <mask
              id={`${id}-ink`}
              maskUnits="userSpaceOnUse"
              x="-200"
              y="-400"
              width="2400"
              height="1600"
            >
              <rect
                x="-200"
                y="-400"
                width="2400"
                height="1600"
                fill={`url(#${id}-fade)`}
              />
            </mask>
          </defs>
          <path
            d={path}
            stroke="#fff"
            strokeOpacity={0.45}
            strokeWidth={2.5}
            strokeDasharray="3 13"
          />
        </>
      )}

      <g mask={inkMask}>
        <g stroke={glow} style={{ filter: `blur(${width * 1.6}px)` }}>
          <motion.path
            d={path}
            strokeWidth={width * 2.6}
            strokeOpacity={0.55}
            {...draw(1.9, 0)}
          />
          <motion.path
            d={head}
            strokeWidth={width * 2.6}
            strokeOpacity={0.55}
            {...draw(0.35, 1.8)}
          />
        </g>
        <motion.path
          d={path}
          stroke={color}
          strokeWidth={width}
          {...draw(1.9, 0)}
        />
        <motion.path
          d={head}
          stroke={color}
          strokeWidth={width}
          {...draw(0.35, 1.8)}
        />
        {/* Hidden until the line is drawn, or the spark would run on nothing */}
        <motion.g
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: reduced ? 0 : delay + 2.2 }}
        >
          <path
            d={path}
            pathLength={1}
            stroke="#ffd9c2"
            strokeWidth={width * 0.4}
            className="animate-spark"
          />
        </motion.g>
      </g>
    </svg>
  );
}
