"use client";

import { useRef, useState, type ReactNode } from "react";
import { useInView } from "framer-motion";
import {
  IconArrowLeft,
  IconArrowRight,
  IconQuote,
  IconQuoteFilled,
} from "@tabler/icons-react";
import { testimonials, type Testimonial } from "@/lib/data";
import { cn } from "@/lib/utils";

const count = testimonials.length;

/** Titles are not part of anyone's initials. */
function initials(name: string) {
  const words = name.split(/\s+/).filter((w) => !/^(md|dr)\.?$/i.test(w));
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return `${words[0][0]}${last}`.toUpperCase();
}

/** Places from the review being shown, the short way round: -1 is just before it. */
function offsetFrom(active: number, i: number) {
  const ahead = (i - active + count) % count;
  return ahead > count / 2 ? ahead - count : ahead;
}

/** One review at a time, with the ones beside it in view. It loops, and moves on by itself. */
export function Testimonials() {
  const stage = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);
  const inView = useInView(stage, { amount: 0.4 });
  const [active, setActive] = useState(0);

  const step = (by: number) => setActive((i) => (i + by + count) % count);

  return (
    <section className="relative isolate overflow-hidden py-20 md:py-28">
      {/* Draft paper, fading out before the sections around it */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-draft [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_70%,transparent)]"
      />
      <h2 className="mx-auto max-w-4xl px-6 text-center font-heading text-4xl leading-[1.02] font-bold tracking-[-0.035em] text-balance md:text-6xl">
        What clients say about working with us
      </h2>

      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="Client reviews"
        className="group relative mt-12 md:mt-16"
      >
        {/* Every review sits in the same cell, so the cards keep one height */}
        <div
          ref={stage}
          className="grid touch-pan-y justify-items-center [perspective:1800px]"
          onPointerDown={(e) => {
            swipeStart.current = e.pointerType === "mouse" ? null : e.clientX;
          }}
          onPointerUp={(e) => {
            if (swipeStart.current === null) return;
            const moved = e.clientX - swipeStart.current;
            swipeStart.current = null;
            if (Math.abs(moved) > 40) step(moved < 0 ? 1 : -1);
          }}
          onPointerCancel={() => {
            swipeStart.current = null;
          }}
        >
          {testimonials.map((t, i) => (
            <Review
              key={t.name}
              review={t}
              offset={offsetFrom(active, i)}
              playing={inView}
            />
          ))}
        </div>

        {/* Arrows stand at the card's edges, or beside the dots on small screens */}
        <div className="mt-8 flex items-center justify-between px-6 md:mt-10 md:justify-center">
          <Arrow
            label="Previous review"
            onClick={() => step(-1)}
            className="md:left-[calc(50%-min(37%,30rem))] md:-translate-x-1/2"
          >
            <IconArrowLeft aria-hidden size={24} stroke={2} />
          </Arrow>
          <div className="flex items-center">
            {testimonials.map((t, i) => {
              const selected = i === active;
              return (
                <button
                  key={t.name}
                  type="button"
                  aria-current={selected}
                  aria-label={`Show review ${i + 1} of ${count}, from ${t.name}`}
                  onClick={() => setActive(i)}
                  className={cn(
                    "group/dot grid h-11 cursor-pointer place-items-center px-1.5 transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    selected ? "w-14" : "w-6",
                  )}
                >
                  <span
                    className={cn(
                      "block h-3 w-full overflow-hidden rounded-full border-2 transition-colors",
                      selected
                        ? "border-primary motion-reduce:bg-primary"
                        : "border-foreground/35 group-hover/dot:border-primary",
                    )}
                  >
                    {/* Time left on this review. Holds while you read or choose */}
                    {selected && (
                      <span
                        onAnimationEnd={() => step(1)}
                        className={cn(
                          "block h-full origin-left animate-[fill_8s_linear_forwards] bg-primary group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] motion-reduce:hidden",
                          !inView && "[animation-play-state:paused]",
                        )}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          <Arrow
            label="Next review"
            onClick={() => step(1)}
            className="md:right-[calc(50%-min(37%,30rem))] md:translate-x-1/2"
          >
            <IconArrowRight aria-hidden size={24} stroke={2} />
          </Arrow>
        </div>
      </div>
    </section>
  );
}

/** A pencil draft while it waits at the side, inked in once it reaches the middle. */
function Review({
  review: t,
  offset,
  playing,
}: {
  review: Testimonial;
  offset: number;
  playing: boolean;
}) {
  const open = offset === 0;
  return (
    <figure
      aria-hidden={!open}
      style={{
        // Flat in the middle, so the text there stays sharp
        transform: open
          ? "none"
          : `translateX(${offset * 97}%) rotateY(${offset * -24}deg) scale(0.84)`,
      }}
      className={cn(
        "relative isolate flex w-[calc(100%-3rem)] max-w-[60rem] flex-col justify-between gap-10 overflow-hidden rounded-[28px] p-7 transition-[transform,opacity,visibility,color,box-shadow] duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] [grid-area:1/1] md:w-[74%] md:rounded-[40px] md:px-16 md:py-14",
        open
          ? "z-10 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_50px_110px_-40px_rgba(255,49,49,0.75)]"
          : "text-foreground/45",
        Math.abs(offset) > 1 && "invisible opacity-0",
      )}
    >
      <span
        aria-hidden
        className="absolute inset-0 -z-20 rounded-[inherit] border-2 border-dashed border-foreground/30 bg-draft"
      />
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 bg-ink bg-[radial-gradient(40rem_26rem_at_100%_0%,rgba(255,49,49,0.5),transparent_70%),radial-gradient(30rem_20rem_at_0%_100%,rgba(255,138,61,0.2),transparent_70%)] transition-opacity duration-500",
          !open && "opacity-0",
        )}
      />

      {/* The quote mark: always sketched, then inked from left to right */}
      <span aria-hidden className="relative -mb-4 -ml-3 block size-20 rotate-180 md:-mb-6 md:-ml-5 md:size-32">
        <IconQuote stroke={0.6} strokeDasharray="0.7 0.9" className="size-full" />
        <IconQuoteFilled
          className={cn(
            "absolute inset-0 size-full text-primary drop-shadow-[0_0_18px_rgba(255,49,49,0.6)] transition-[clip-path] ease-[cubic-bezier(0.65,0,0.35,1)]",
            open && playing
              ? "delay-300 duration-1000 [clip-path:inset(-20%)]"
              : "duration-300 [clip-path:inset(-20%_100%_-20%_-20%)]",
          )}
        />
      </span>

      <blockquote className="font-heading text-[1.65rem] leading-[1.22] font-bold tracking-[-0.03em] text-pretty md:text-[2.5rem] md:leading-[1.15]">
        {t.quote.split(" ").map((word, i) => (
          <span
            key={i}
            style={open ? { animationDelay: `${250 + i * 55}ms` } : undefined}
            className={cn(
              open && "animate-ink motion-reduce:animate-none",
              open && !playing && "[animation-play-state:paused]",
            )}
          >
            {word}{" "}
          </span>
        ))}
      </blockquote>

      <figcaption className="flex items-center gap-4 md:gap-5">
        <span
          aria-hidden
          className={cn(
            "grid size-14 shrink-0 place-items-center rounded-full font-heading text-lg font-bold transition-colors duration-500 md:size-16 md:text-xl",
            open
              ? "bg-primary text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_0_26px_rgba(255,49,49,0.6)]"
              : "border-2 border-dashed border-foreground/30",
          )}
        >
          {initials(t.name)}
        </span>
        <span>
          <span className="block font-hand text-3xl leading-none md:text-4xl">
            {t.name}
          </span>
          <span className={cn("mt-1.5 block text-base", open && "text-white/70")}>
            {t.role}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

function Arrow({
  label,
  onClick,
  className,
  children,
}: {
  label: string;
  onClick: () => void;
  className: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-primary text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_0_24px_rgba(255,49,49,0.55)] transition-colors hover:bg-[#f01f1f] focus-visible:rounded-full focus-visible:outline-foreground md:absolute md:top-[calc(50%-2.6rem)] md:z-20 md:size-16 md:-translate-y-1/2",
        className,
      )}
    >
      {children}
    </button>
  );
}
