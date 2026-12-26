"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { IconArrowsHorizontal } from "@tabler/icons-react";
import { dawat } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Container } from "../shared/container";
import { GlowLine } from "../shared/glow-line";
import { SectionHeading } from "./section-heading";

// The questions a job like this opens with, and the service that answers each
const plan = [
  {
    label: "Strategy",
    draft: "where do we even start?",
    brand: "One digital marketing strategy behind everything",
  },
  {
    label: "Accounts",
    draft: "more than one business, who posts where?",
    brand: "Every business account managed by one team",
  },
  {
    label: "Content",
    draft: "what goes up this week?",
    brand: "Social media content, planned ahead",
  },
  {
    label: "Ads",
    draft: "how do we reach people over there?",
    brand: "Paid Meta ads for an international market",
  },
];

// Bangladesh, on the right, to Italy, on the left, with the logo's loop between
const route =
  "M600 320 C 560 210 440 150 366 200 C 292 252 330 358 410 346 C 492 332 476 214 384 164 C 290 114 160 120 44 96";
const routeHead = "M104 40 L44 96 L116 138";

export function DawatSlider() {
  const stage = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const inView = useInView(stage, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();

  // How much of the stage, from the left, still shows the draft
  const split = useMotionValue(50);
  const rest = useTransform(split, (v) => 100 - v);
  const clipPath = useMotionTemplate`inset(0 ${rest}% 0 0)`;
  const left = useMotionTemplate`${split}%`;

  // Keep the native slider in step, so keyboard and screen readers agree
  useEffect(
    () =>
      split.on("change", (v) => {
        if (range.current) range.current.value = String(v);
      }),
    [split],
  );

  // Inks the draft once, without being asked, and rests on the finished side
  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(split, [100, 12], {
      duration: 2.4,
      ease: [0.65, 0, 0.35, 1],
    });
    return () => controls.stop();
  }, [inView, reduced, split]);

  const slideTo = (v: number) =>
    animate(split, v, { duration: reduced ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] });

  return (
    <section className="pb-24 md:pb-32">
      <Container>
        <SectionHeading
          title="A client in Italy, marketed from Bangladesh"
          intro="Dawat Restaurant is our international client. Drag across to go from the questions on day one to what we run for them."
          link={{ href: `/work#${dawat.slug}`, label: "See the Dawat work" }}
        />

        <div
          ref={stage}
          className="relative mt-10 grid overflow-hidden rounded-[28px] shadow-[0_0_0_1px_rgba(40,42,42,0.12),0_40px_90px_-40px_rgba(255,49,49,0.45)] md:mt-14 md:rounded-[40px]"
        >
          <Side brand />
          <motion.div
            aria-hidden
            style={{ clipPath }}
            className="z-10 grid [grid-area:1/1]"
          >
            <Side />
          </motion.div>

          <input
            ref={range}
            type="range"
            min={0}
            max={100}
            defaultValue={50}
            aria-label="Show more of the draft or more of the finished work"
            onPointerDown={() => split.stop()}
            onChange={(e) => {
              split.stop();
              split.set(Number(e.target.value));
            }}
            className="peer absolute inset-0 z-30 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
          />
          <motion.div
            aria-hidden
            style={{ left }}
            className="pointer-events-none absolute inset-y-0 z-20 w-[3px] -translate-x-1/2 bg-primary shadow-[0_0_18px_rgba(255,49,49,0.8),0_0_50px_rgba(255,138,61,0.6)] peer-focus-visible:w-[6px]"
          >
            <span className="absolute top-1/2 left-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_0_24px_rgba(255,49,49,0.7)]">
              <IconArrowsHorizontal size={24} stroke={2} />
            </span>
          </motion.div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => slideTo(100)} className="btn-secondary">
            Show the draft
          </button>
          <button type="button" onClick={() => slideTo(0)} className="btn-secondary">
            Show what we run
          </button>
        </div>
      </Container>
    </section>
  );
}

/** Both sides share one layout, so the divider reads as one plan being inked. */
function Side({ brand = false }: { brand?: boolean }) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col p-6 [grid-area:1/1] md:p-12 lg:p-14",
        brand
          ? "bg-ink bg-[radial-gradient(48rem_34rem_at_0%_30%,rgba(255,49,49,0.34),transparent_70%),radial-gradient(30rem_22rem_at_100%_100%,rgba(255,138,61,0.14),transparent_70%)] text-white"
          : "bg-draft text-foreground",
      )}
    >
      <div className="flex min-h-14 flex-wrap items-center gap-x-5 gap-y-2">
        <h3
          className={cn(
            "rounded-2xl border-2 px-5 py-2 font-heading text-2xl leading-tight font-bold tracking-[-0.025em] md:text-3xl",
            brand
              ? "border-primary bg-primary text-white"
              : "border-dashed border-foreground/35",
          )}
        >
          {dawat.client}
        </h3>
        <p className={cn("text-base md:text-lg", brand ? "text-white/70" : "text-muted")}>
          {dawat.kind}
        </p>
      </div>

      <div className="relative mt-8 md:mt-6 md:pb-6">
        <p
          className={cn(
            "font-heading text-[clamp(6.5rem,31vw,19rem)] leading-[1.05] font-extrabold tracking-[-0.055em]",
            brand ? "text-primary" : "text-outline [--outline-stroke:rgba(40,42,42,0.5)]",
          )}
        >
          Italy
        </p>
        <div className="relative -mt-4 ml-auto w-[88%] md:absolute md:right-0 md:bottom-0 md:mt-0 md:w-[48%]">
          {brand ? (
            <GlowLine
              viewBox="0 0 640 380"
              path={route}
              head={routeHead}
              width={17}
              delay={0.6}
              className="block h-auto w-full"
            />
          ) : (
            <svg
              viewBox="0 0 640 380"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="block h-auto w-full stroke-foreground/45"
            >
              <path d={route} strokeWidth={3} strokeDasharray="3 13" />
              <path d={routeHead} strokeWidth={3} strokeDasharray="3 13" />
            </svg>
          )}
          <p
            className={cn(
              "text-right",
              brand
                ? "font-heading text-xl font-bold tracking-[-0.02em] md:text-2xl"
                : "font-hand text-2xl leading-7 md:text-[1.75rem] md:leading-8",
            )}
          >
            Bangladesh
          </p>
        </div>
      </div>

      <dl
        className={cn(
          "mt-8 grid gap-x-8 gap-y-6 border-t pt-8 sm:grid-cols-2 lg:grid-cols-4",
          brand ? "border-white/20" : "border-dashed border-foreground/35",
        )}
      >
        {plan.map((row) => (
          <div key={row.label}>
            <dt className={cn("text-base", brand ? "text-white/70" : "text-muted")}>
              {row.label}
            </dt>
            <dd
              className={cn(
                "mt-1 min-h-14 md:min-h-[5.25rem]",
                brand
                  ? "font-heading text-xl leading-7 font-bold tracking-[-0.02em]"
                  : "font-hand text-2xl leading-7",
              )}
            >
              {brand ? row.brand : row.draft}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
