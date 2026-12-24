"use client";

import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;
const once = { once: true, amount: 0.5 } as const;

// What the calculator shows for the numbers it opens with
const price = [
  { label: "Product", taka: 115, color: "#ffffff" },
  { label: "Delivery and returns", taka: 87, color: "rgba(255,255,255,0.55)" },
  { label: "Running costs", taka: 20, color: "rgba(255,255,255,0.3)" },
  { label: "Ads", taka: 51, color: "#ff3131" },
  { label: "Your profit", taka: 68, color: "#ff8a3d" },
];

export function PricePreview() {
  return (
    <div className="w-full">
      <p className="flex items-baseline justify-between gap-4">
        <span className="text-lg text-white/70">Sell it at</span>
        <span className="font-heading text-6xl leading-none font-extrabold tracking-[-0.05em] tabular-nums md:text-7xl">
          ৳341
        </span>
      </p>
      <div className="mt-8 flex h-12 gap-1">
        {price.map((p, i) => (
          <motion.span
            key={p.label}
            className="origin-left rounded-md"
            style={{ flexGrow: p.taka, flexBasis: 0, background: p.color }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={once}
            transition={{ duration: 0.7, delay: 0.2 + i * 0.12, ease }}
          />
        ))}
      </div>
      <ul className="mt-6 grid gap-x-8 gap-y-2 text-base sm:grid-cols-2">
        {price.map((p) => (
          <li key={p.label} className="flex items-center gap-2.5">
            <span
              className="h-3 w-3 shrink-0 rounded-sm"
              style={{ background: p.color }}
            />
            <span className="flex-1 text-white/75">{p.label}</span>
            <span className="tabular-nums">৳{p.taka}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const areas = [
  { label: "Branding", score: 83 },
  { label: "Social media", score: 67 },
  { label: "Content", score: 50 },
  { label: "Ads and tracking", score: 33 },
  { label: "Trust", score: 67 },
];

export function AuditPreview() {
  return (
    <div className="grid w-full items-center gap-8 sm:grid-cols-[13rem_1fr] md:gap-10">
      <div className="relative mx-auto w-52">
        <svg viewBox="0 0 200 116" fill="none" className="w-full overflow-visible">
          <path
            d="M14 106 A 86 86 0 0 1 186 106"
            stroke="rgba(40,42,42,0.12)"
            strokeWidth={16}
            strokeLinecap="round"
          />
          <motion.path
            d="M14 106 A 86 86 0 0 1 186 106"
            stroke="#ff3131"
            strokeWidth={16}
            strokeLinecap="round"
            className="drop-shadow-[0_0_10px_rgba(255,49,49,0.6)]"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 0.6 }}
            viewport={once}
            transition={{ duration: 1.4, delay: 0.2, ease }}
          />
        </svg>
        <p className="absolute inset-x-0 bottom-0 text-center font-heading text-5xl leading-none font-extrabold tracking-[-0.05em]">
          60
        </p>
      </div>
      <ul className="flex flex-col gap-3">
        {areas.map((a, i) => (
          <li key={a.label}>
            <span className="flex justify-between text-base">
              {a.label}
              <span className="text-muted tabular-nums">{a.score}</span>
            </span>
            <span className="mt-1 block h-2 rounded-full bg-foreground/10">
              <motion.span
                className={`block h-full origin-left rounded-full ${a.score < 50 ? "bg-primary" : "bg-dark"}`}
                style={{ width: `${a.score}%` }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={once}
                transition={{ duration: 0.8, delay: 0.4 + i * 0.1, ease }}
              />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
