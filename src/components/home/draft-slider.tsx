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
import { cn } from "@/lib/utils";
import { Container } from "../shared/container";
import { SectionHeading } from "./section-heading";

const plan = [
  {
    label: "Audience",
    draft: "Everyone in Bangladesh, 18 to 65",
    brand: "Women 24 to 40 who already buy clothes online",
  },
  {
    label: "Budget",
    draft: "Boost it for ৳500 and hope",
    brand: "Four ads tested, the money moves to the winner",
  },
  {
    label: "Goal",
    draft: "More likes?",
    brand: "Cost per order, checked every week",
  },
];

export function DraftSlider() {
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

  // Shows once, without being asked, that the stage moves
  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(split, [100, 6, 50], {
      duration: 3,
      times: [0, 0.6, 1],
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
          title="The same ad, before and after a strategy"
          intro="Drag across to see what changes when someone thinks it through first."
        />

        <div
          ref={stage}
          className="relative mt-10 grid overflow-hidden rounded-[28px] shadow-[0_0_0_1px_rgba(40,42,42,0.12),0_40px_90px_-40px_rgba(255,49,49,0.45)] md:mt-14"
        >
          <Side brand />
          <motion.div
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
            aria-label="Show more of the draft or more of the brand"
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
            Show the brand
          </button>
          <p className="text-sm text-muted">An example ad, not a client&apos;s.</p>
        </div>
      </Container>
    </section>
  );
}

/** Both sides share one layout, so the divider reads as one ad changing. */
function Side({ brand = false }: { brand?: boolean }) {
  return (
    <div
      className={cn(
        "grid gap-8 p-6 [grid-area:1/1] md:grid-cols-2 md:gap-14 md:p-14",
        brand
          ? "bg-ink bg-[radial-gradient(40rem_30rem_at_100%_0%,rgba(255,49,49,0.3),transparent_70%)] text-white"
          : "bg-draft text-foreground",
      )}
    >
      <div
        className={cn(
          "flex flex-col rounded-2xl border-2 p-5 md:p-7",
          brand
            ? "border-transparent bg-white text-foreground"
            : "border-dashed border-foreground/35",
        )}
      >
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "h-10 w-10 rounded-full border-2",
              brand
                ? "border-transparent bg-primary"
                : "border-dashed border-foreground/35",
            )}
          />
          <span
            className={
              brand ? "font-heading text-lg font-bold" : "font-hand text-xl"
            }
          >
            {brand ? "Noksha" : "my page name"}
          </span>
        </div>

        <div className="flex min-h-56 flex-1 items-center py-6 md:min-h-64">
          <p
            className={
              brand
                ? "font-heading text-[2rem] leading-[1.05] font-bold tracking-[-0.03em] md:text-5xl"
                : "font-hand text-[2.1rem] leading-[1.05] md:text-5xl"
            }
          >
            {brand
              ? "Hand-stitched dress, ready before Eid"
              : "EID OFFER!!! best quality dress"}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span
            className={
              brand
                ? "font-heading text-xl font-bold"
                : "font-hand text-xl text-muted"
            }
          >
            {brand ? "৳2,450" : "price? inbox pls"}
          </span>
          <span
            className={cn(
              "rounded-full border-2 px-4 py-2 text-sm whitespace-nowrap",
              brand
                ? "border-transparent bg-primary font-semibold text-white"
                : "border-dashed border-foreground/35 font-hand text-lg leading-5",
            )}
          >
            {brand ? "Order now" : "button??"}
          </span>
        </div>
      </div>

      <dl className="flex flex-col justify-center gap-7 md:gap-10">
        {plan.map((row) => (
          <div key={row.label}>
            <dt className={cn("text-base", brand ? "text-white/70" : "text-muted")}>
              {row.label}
            </dt>
            <dd
              className={cn(
                "mt-1 flex min-h-[4rem] items-start md:min-h-[4.5rem]",
                brand
                  ? "font-heading text-2xl leading-8 font-bold tracking-[-0.02em] md:text-[1.75rem] md:leading-9"
                  : "font-hand text-[1.7rem] leading-8 md:text-[2rem] md:leading-9",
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
