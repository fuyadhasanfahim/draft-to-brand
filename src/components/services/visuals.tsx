"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const once = { once: true, amount: 0.5 } as const;

const blanks = [
  ["For", "busy school offices"],
  ["we are the", "one app"],
  ["that", "replaces five registers"],
];

/** A software product's positioning statement, being filled in by hand. */
export function Positioning() {
  return (
    <motion.p
      initial="hidden"
      whileInView="shown"
      viewport={once}
      className="font-heading text-2xl leading-[1.7] font-bold tracking-[-0.02em] md:text-[1.75rem]"
    >
      {blanks.map(([lead, answer], i) => (
        <span key={lead} className="block">
          {lead}{" "}
          <span className="relative inline-block border-b-2 border-dashed border-foreground/30 px-1 leading-[1.2]">
            <motion.span
              className="inline-block font-hand text-[1.25em] font-normal tracking-normal text-[color:var(--color-primary-text)]"
              variants={{
                hidden: { clipPath: "inset(-20% 100% -20% 0%)" },
                shown: { clipPath: "inset(-20% -5% -20% 0%)" },
              }}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.7, ease: "linear" }}
            >
              {answer}
            </motion.span>
          </span>
        </span>
      ))}
    </motion.p>
  );
}

/** Our own identity, taken apart: logo, letter and colours. */
export function IdentityKit() {
  return (
    <div className="grid grid-cols-3 gap-3">
      <span className="col-span-3 grid place-items-center rounded-2xl border-2 border-dashed border-foreground/20 px-8 py-9">
        <Image
          src="/logo.png"
          width={1040}
          height={338}
          alt=""
          className="h-auto w-full max-w-56"
        />
      </span>
      <span className="col-span-2 row-span-2 flex items-end justify-between rounded-2xl bg-paper p-5">
        <span className="font-hand text-7xl leading-none md:text-8xl">Dd</span>
        <span className="font-heading text-7xl leading-none font-extrabold tracking-[-0.05em] md:text-8xl">
          Bb
        </span>
      </span>
      <span className="min-h-16 rounded-2xl bg-primary" />
      <span className="min-h-16 rounded-2xl bg-ink" />
    </div>
  );
}

const formats = [
  { name: "Reel", shape: "aspect-[9/16] bg-primary" },
  { name: "Story", shape: "aspect-[9/16] bg-dark" },
  { name: "Post", shape: "aspect-[4/5] bg-dark" },
  { name: "Article", shape: "aspect-[4/5] bg-white shadow-[inset_0_0_0_2px_var(--color-dark)]" },
];

/** One story told once, then cut to fit every channel. */
export function OneStory() {
  return (
    <div>
      <p className="rounded-2xl border-2 border-dashed border-foreground/30 px-5 py-4 text-center font-hand text-3xl leading-tight">
        One customer&apos;s story
      </p>
      <ul className="mt-6 grid grid-cols-4 items-start gap-3">
        {formats.map((f, i) => (
          <motion.li
            key={f.name}
            initial={{ y: -36, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={once}
            transition={{ duration: 0.7, delay: 0.3 + i * 0.15, ease }}
          >
            <span
              className={cn(
                "flex flex-col justify-end gap-1.5 rounded-xl p-2.5 md:p-3",
                f.shape,
              )}
            >
              {["w-full", "w-full", "w-3/5"].map((w, line) => (
                <span
                  key={line}
                  className={cn(
                    "h-1.5 rounded-full",
                    w,
                    f.name === "Article" ? "bg-foreground/30" : "bg-white/60",
                  )}
                />
              ))}
            </span>
            <span className="mt-2 block text-base font-semibold">{f.name}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

// Twelve weeks: where each part of the plan starts and how long it runs
const roadmap = [
  { name: "Market research", bar: "col-start-1 col-span-4" },
  { name: "Competitor analysis", bar: "col-start-3 col-span-4" },
  { name: "Marketing roadmap", bar: "col-start-6 col-span-3" },
  { name: "Growth strategy", bar: "col-start-8 col-span-5", live: true },
];

/** The first three months of a plan, one part leading to the next. */
export function Roadmap() {
  return (
    <div>
      <div className="grid grid-cols-3 border-b border-white/25 pb-3 text-white/70">
        <span>Month 1</span>
        <span>Month 2</span>
        <span>Month 3</span>
      </div>
      <ul className="flex flex-col gap-5 bg-[linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] bg-[size:33.333%_100%] pt-5">
        {roadmap.map((r, i) => (
          <li key={r.name}>
            <span className={cn("pl-3", r.live ? "font-semibold" : "text-white/85")}>
              {r.name}
            </span>
            <span className="mt-1.5 grid grid-cols-12">
              <motion.span
                className={cn(
                  "h-7 origin-left rounded-lg",
                  r.bar,
                  r.live
                    ? "bg-primary shadow-[0_0_22px_rgba(255,49,49,0.6)]"
                    : "bg-white/85",
                )}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={once}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.3, ease }}
              />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const ads = [
  { name: "Product photo", share: 9 },
  { name: "Customer story", share: 64 },
  { name: "Discount offer", share: 15 },
  { name: "Making-of video", share: 12 },
];

/** Budgets start equal, then move to the ad that works. */
export function AdTest() {
  return (
    <ul className="flex flex-col gap-4">
      {ads.map((ad) => {
        const winner = ad.share > 50;
        return (
          <li
            key={ad.name}
            className="grid grid-cols-[7.5rem_1fr] items-center gap-4 md:grid-cols-[9rem_1fr]"
          >
            <span className={winner ? "font-semibold" : "text-white/70"}>
              {ad.name}
            </span>
            <motion.span
              className={cn(
                "h-9 rounded-lg",
                winner
                  ? "bg-primary shadow-[0_0_22px_rgba(255,49,49,0.6),0_0_60px_rgba(255,138,61,0.35)]"
                  : "bg-white/15",
              )}
              initial={{ width: "36%" }}
              whileInView={{ width: `${ad.share * 1.5}%` }}
              viewport={once}
              transition={{ duration: 1.4, delay: 0.5, ease }}
            />
          </li>
        );
      })}
    </ul>
  );
}

const messages = [
  { day: "Day 1", text: "Thank you for asking! Here is our price list." },
  { day: "Day 3", text: "Any questions about it? Just reply here." },
  { day: "Day 7", text: "See how a business like yours uses it." },
  { day: "Day 14", text: "Shall we book your first order?" },
];

/** What one lead hears from the business, from enquiry to first order. */
export function FollowUp() {
  return (
    <ol className="flex flex-col gap-3">
      {messages.map((m, i) => (
        <motion.li
          key={m.day}
          className="grid grid-cols-[4rem_1fr] items-center gap-3"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={once}
          transition={{ duration: 0.6, delay: 0.3 + i * 0.35, ease }}
        >
          <span className="text-white/70">{m.day}</span>
          <span
            className={cn(
              "rounded-2xl rounded-bl-md px-4 py-3 leading-6",
              i === messages.length - 1
                ? "bg-primary font-semibold shadow-[0_0_22px_rgba(255,49,49,0.5)]"
                : "bg-white text-foreground",
            )}
          >
            {m.text}
          </span>
        </motion.li>
      ))}
    </ol>
  );
}
