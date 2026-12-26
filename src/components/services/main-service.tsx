"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { coreService } from "@/lib/data";
import { cn } from "@/lib/utils";
import { DrawnTick } from "../shared/drawn-tick";

/** The core service: everything in it, over a month of planned posts. */
export function MainService({ href, label }: { href: string; label: string }) {
  return (
    <div className="overflow-hidden rounded-[28px] bg-ink bg-[radial-gradient(48rem_32rem_at_0%_100%,rgba(255,49,49,0.42),transparent_70%)] text-white md:rounded-[40px]">
      <div className="grid gap-12 p-7 md:p-12 lg:grid-cols-12 lg:gap-14 lg:p-14">
        <div className="lg:col-span-7">
          <p className="text-lg font-semibold text-[#ff7a6b]">
            Our core service
          </p>
          <h3 className="mt-3 font-heading text-[2.35rem] leading-[1.02] font-bold tracking-[-0.04em] text-balance md:text-7xl">
            {coreService.title}
          </h3>
          <p className="mt-6 max-w-xl text-lg leading-7 text-white/75 md:text-xl md:leading-[30px]">
            {coreService.summary}
          </p>
          <Link href={href} className="btn-accent mt-9">
            {label}
          </Link>
        </div>
        <ul className="self-center lg:col-span-5">
          {coreService.includes.map((item) => (
            <li
              key={item}
              className="flex items-center gap-4 border-white/15 py-3 font-heading text-xl font-bold tracking-[-0.02em] not-first:border-t"
            >
              <DrawnTick className="w-5 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <MonthStrip className="grid-cols-10 px-7 pb-7 md:grid-cols-[repeat(30,minmax(0,1fr))] md:gap-1.5 md:px-12 md:pb-12 lg:px-14" />
    </div>
  );
}

// Days of a month that carry a post
const postDays = [1, 3, 4, 6, 8, 10, 11, 13, 15, 17, 18, 20, 22, 24, 25, 27, 29];

/** Thirty days, with a post on the ones that carry one. */
export function MonthStrip({ className }: { className: string }) {
  return (
    <div
      aria-hidden
      className={cn("grid gap-1", className)}
    >
      {Array.from({ length: 30 }, (_, i) => {
        const order = postDays.indexOf(i + 1);
        return (
          <span
            key={i}
            className="aspect-square overflow-hidden rounded-md bg-white/10 md:aspect-[1/1.7]"
          >
            {order >= 0 && (
              <motion.span
                className={cn(
                  "block h-full w-full origin-bottom",
                  order % 3 === 1 ? "bg-primary" : "bg-white",
                )}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + order * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}
