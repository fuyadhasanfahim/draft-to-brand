"use client";

import { Children, useRef, type ReactNode } from "react";
import {
  motion,
  type MotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * A list joined by a dashed line that is inked in red, dot to dot, as you
 * scroll. `row` lays it out left to right on large screens.
 */
export function DotLine({
  children,
  row,
  light,
  className,
}: {
  children: ReactNode;
  row?: boolean;
  light?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.55"],
  });
  const items = Children.toArray(children);

  return (
    <ol
      ref={ref}
      className={cn(
        "grid gap-[var(--gap)] pl-10 [--gap:2.5rem]",
        row && "lg:auto-cols-fr lg:grid-flow-col lg:gap-8 lg:pt-12 lg:pl-0",
        className,
      )}
    >
      {items.map((item, i) => (
        <Stop
          key={i}
          progress={scrollYProgress}
          index={i}
          last={items.length - 1}
          row={row}
          light={light}
        >
          {item}
        </Stop>
      ))}
    </ol>
  );
}

function Stop({
  children,
  progress,
  index,
  last,
  row,
  light,
}: {
  children: ReactNode;
  progress: MotionValue<number>;
  index: number;
  last: number;
  row?: boolean;
  light?: boolean;
}) {
  // Each dot lights as the line reaches it, then the next stretch starts
  const step = 1 / Math.max(last, 1);
  const at = index * step;
  const lit = useTransform(progress, [at - 0.03, at], [0, 1]);
  const drawn = useTransform(progress, [at, at + step], [0, 1]);

  return (
    <li className="relative">
      {index < last && (
        // Centre of this dot to centre of the next: 100% plus the grid gap
        <span
          aria-hidden
          className={cn(
            "absolute top-3.5 -left-[31px] h-[calc(100%+var(--gap))] w-0.5",
            row &&
              "lg:-top-[39px] lg:left-2.5 lg:h-0.5 lg:w-[calc(100%+2rem)]",
          )}
        >
          <span
            className={cn(
              "absolute inset-0 border-l-2 border-dashed",
              light ? "border-foreground/25" : "border-white/30",
              row && "lg:border-t-2 lg:border-l-0",
            )}
          />
          <motion.span
            style={{ scaleY: drawn }}
            className={cn(
              "absolute inset-y-0 -left-px w-1 origin-top bg-primary shadow-[0_0_16px_rgba(255,49,49,0.7)]",
              row && "lg:hidden",
            )}
          />
          {row && (
            <motion.span
              style={{ scaleX: drawn }}
              className="absolute inset-x-0 -top-px hidden h-1 origin-left bg-primary shadow-[0_0_16px_rgba(255,49,49,0.7)] lg:block"
            />
          )}
        </span>
      )}
      <span
        aria-hidden
        className={cn(
          "absolute top-1 -left-10 h-5 w-5 rounded-full border-2",
          light ? "border-foreground/30 bg-white" : "border-white/40 bg-ink",
          row && "lg:-top-12 lg:left-0",
        )}
      >
        <motion.span
          style={{ opacity: lit }}
          className="absolute -inset-0.5 rounded-full bg-primary shadow-[0_0_18px_rgba(255,49,49,0.9)]"
        />
      </span>
      {children}
    </li>
  );
}
