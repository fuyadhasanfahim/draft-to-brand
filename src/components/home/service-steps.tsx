"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { IconArrowUpRight, IconPlus } from "@tabler/icons-react";
import { clientsFor, coreService, services } from "@/lib/data";
import { cn } from "@/lib/utils";
import { MonthStrip } from "../services/main-service";

/**
 * Every service in one chart. The core service stands at full height in ink, and
 * the others rise beside it. The open step is inked in; the rest are still
 * drafts. On small screens the same steps stack into a list that opens in place.
 */
export function ServiceSteps() {
  const [active, setActive] = useState(0);

  return (
    <ol className="mt-12 flex flex-col gap-2.5 overflow-hidden md:mt-16 lg:h-[780px] lg:flex-row lg:items-end lg:gap-3">
      {services.map((s, i) => {
        const open = i === active;
        const core = s === coreService;
        const clients = clientsFor(s.slug).slice(0, 3);
        return (
          <motion.li
            key={s.slug}
            initial={{ y: 80 + i * 40 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            style={{ "--h": core ? "100%" : `${74 + i * 4.3}%` } as CSSProperties}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            className={cn(
              "relative isolate min-w-0 overflow-hidden rounded-[24px] border-2 transition-[flex-grow,border-color] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] lg:h-[var(--h)] lg:basis-0 lg:rounded-[28px]",
              open || core
                ? "border-transparent text-white"
                : "border-dashed border-foreground/25 hover:border-primary",
              open ? "lg:grow-[5]" : core ? "lg:grow-[1.5]" : "lg:grow",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "absolute -inset-0.5 -z-20",
                core
                  ? "bg-ink bg-[radial-gradient(36rem_26rem_at_0%_100%,rgba(255,49,49,0.5),transparent_70%)]"
                  : "bg-draft",
              )}
            />
            <span
              aria-hidden
              className={cn(
                "absolute -inset-0.5 -z-10 bg-[linear-gradient(to_bottom_right,#e02828,#b01b1b)] transition-opacity duration-200",
                (!open || core) && "opacity-0",
              )}
            />

            <h3 className={cn(!open && "lg:h-full")}>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`step-${s.slug}`}
                onClick={() => setActive(i)}
                className={cn(
                  "flex w-full cursor-pointer items-center gap-4 p-5 text-left font-heading font-bold",
                  open
                    ? "lg:flex-col lg:items-start lg:gap-0 lg:p-8 lg:pb-0"
                    : "lg:h-full lg:flex-col lg:justify-between lg:px-2 lg:py-7",
                )}
              >
                <span className="w-9 shrink-0 text-2xl leading-none font-extrabold tracking-[-0.04em] tabular-nums lg:w-auto lg:text-5xl">
                  {i + 1}
                </span>
                <span
                  className={cn(
                    "text-2xl leading-tight tracking-[-0.03em]",
                    open
                      ? "lg:mt-5 lg:w-[19rem] lg:text-4xl xl:w-[27rem] xl:text-[2.75rem] xl:leading-[1.05]"
                      : "lg:rotate-180 lg:max-h-[19rem] lg:text-2xl lg:leading-[1.1] lg:text-balance lg:[writing-mode:vertical-rl]",
                  )}
                >
                  {s.title}
                </span>
                <IconPlus
                  aria-hidden
                  size={22}
                  className={cn(
                    "ml-auto shrink-0 transition-transform duration-300 lg:hidden",
                    open && "rotate-45",
                  )}
                />
              </button>
            </h3>

            <div
              id={`step-${s.slug}`}
              className={cn(
                "grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                open
                  ? "visible grid-rows-[1fr] opacity-100 lg:delay-150"
                  : "invisible grid-rows-[0fr] opacity-0 lg:hidden",
              )}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-6 pl-[4.5rem] lg:w-[23rem] lg:px-8 lg:pb-8 xl:w-[31rem]">
                  {core && (
                    <p className="mb-2 text-base font-semibold text-[#ff7a6b] lg:mt-3 lg:text-lg">
                      Our core service
                    </p>
                  )}
                  <p className={cn("text-lg leading-7", !core && "lg:mt-3")}>
                    {s.summary}
                  </p>
                  <ul className="mt-5 grid gap-x-6 border-t border-white/30 pt-4 text-base leading-7 font-semibold sm:grid-cols-2 lg:max-xl:grid-cols-1">
                    {s.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {clients.length > 0 && (
                    <p className="mt-4 text-base leading-6 text-white/85 lg:max-xl:hidden">
                      Done for {new Intl.ListFormat("en").format(clients)}
                    </p>
                  )}
                  <Link
                    href={`/services#${s.slug}`}
                    className="mt-5 inline-flex items-center gap-1 font-semibold underline decoration-white/50 underline-offset-4 hover:decoration-white"
                  >
                    About {s.title}
                    <IconArrowUpRight aria-hidden size={18} />
                  </Link>
                  {core && <MonthStrip className="mt-8 grid-cols-10 lg:hidden xl:grid xl:grid-cols-15" />}
                </div>
              </div>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
