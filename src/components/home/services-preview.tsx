"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { IconArrowUpRight } from "@tabler/icons-react";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Container } from "../shared/container";
import { SectionHeading } from "./section-heading";

const drawn = ["meta-ads", "brand-identity", "social-media"];
const listed = services.filter((s) => !drawn.includes(s.slug));

const ease = [0.16, 1, 0.3, 1] as const;
const once = { once: true, amount: 0.5 } as const;

export function ServicesPreview() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <SectionHeading
          title="One team for the plan, the ads and everything around them"
          link={{ href: "/services", label: "All services" }}
        />

        <div className="mt-14 grid gap-4 md:mt-20 lg:grid-cols-12">
          <Tile
            slug="meta-ads"
            title="Meta Ads"
            text="Facebook and Instagram campaigns. We test several ads at once and move your budget to the one that sells."
            className="bg-ink bg-[radial-gradient(36rem_24rem_at_100%_100%,rgba(255,49,49,0.35),transparent_70%)] text-white lg:col-span-7"
            textClassName="text-white/75"
          >
            <AdTest />
          </Tile>
          <Tile
            slug="brand-identity"
            title="Brand strategy"
            text="Who you are for and why they should pick you, settled before anything is designed."
            className="bg-paper lg:col-span-5"
          >
            <Positioning />
          </Tile>
          <Tile
            slug="social-media"
            title="Social media"
            text="A month of posts planned ahead, made for each platform, with someone answering your customers."
            className="bg-paper lg:col-span-5"
          >
            <MonthPlan />
          </Tile>

          <ul className="rounded-[28px] border border-foreground/12 px-6 py-3 md:px-10 md:py-6 lg:col-span-7">
            {listed.map((s) => (
              <li
                key={s.slug}
                className="border-foreground/10 not-first:border-t"
              >
                <Link
                  href={`/services#${s.slug}`}
                  className="group flex items-center justify-between gap-6 py-5"
                >
                  <span>
                    <span className="font-heading text-xl font-bold tracking-[-0.02em] transition-colors group-hover:text-[color:var(--color-primary-text)] md:text-2xl">
                      {s.title}
                    </span>
                    <span className="mt-1 block text-base leading-6 text-muted">
                      {s.capabilities.slice(0, 3).join(", ")}
                    </span>
                  </span>
                  <IconArrowUpRight
                    size={24}
                    stroke={1.5}
                    className="shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

function Tile({
  slug,
  title,
  text,
  className,
  textClassName = "text-muted",
  children,
}: {
  slug: string;
  title: string;
  text: string;
  className: string;
  textClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={`/services#${slug}`}
      className={cn(
        "group flex flex-col justify-between gap-12 rounded-[28px] p-6 transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(255,49,49,0.4),0_30px_70px_-30px_rgba(255,49,49,0.55)] md:p-10",
        className,
      )}
    >
      <div aria-hidden>{children}</div>
      <div>
        <h3 className="flex items-center justify-between font-heading text-3xl font-bold tracking-[-0.03em] md:text-4xl">
          {title}
          <IconArrowUpRight
            size={28}
            stroke={1.5}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </h3>
        <p className={cn("mt-3 max-w-md text-lg leading-7", textClassName)}>
          {text}
        </p>
      </div>
    </Link>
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

const blanks = [
  ["For", "working mothers"],
  ["we are the", "home bakery"],
  ["that", "delivers before 8 am"],
];

/** A positioning statement being filled in by hand. */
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

// Days of a five-week plan that carry a post
const postDays = [1, 3, 5, 8, 9, 12, 15, 17, 19, 22, 24, 26, 29, 31, 33];

function MonthPlan() {
  return (
    <div className="grid grid-cols-7 gap-2">
      {Array.from({ length: 35 }, (_, day) => {
        const order = postDays.indexOf(day);
        return (
          <span
            key={day}
            className="aspect-square overflow-hidden rounded-lg border border-foreground/12 bg-white"
          >
            {order >= 0 && (
              <motion.span
                className={cn(
                  "block h-full w-full",
                  order % 4 === 1 ? "bg-primary" : "bg-dark",
                )}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + order * 0.07, ease }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}
