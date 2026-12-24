"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const once = { once: true, amount: 0.6 } as const;
const orders = Array.from({ length: 12 }, (_, i) => i);

/** Two versions of a page get the same visitors; one takes more orders. */
export function PageTest() {
  return (
    <div className="grid grid-cols-2 gap-4 md:gap-6">
      <Version name="Page A" taken={3} />
      <Version name="Page B" taken={9} winner />
    </div>
  );
}

function Version({
  name,
  taken,
  winner,
}: {
  name: string;
  taken: number;
  winner?: boolean;
}) {
  return (
    <div>
      <div
        className={cn(
          "flex aspect-[4/5] flex-col gap-2 rounded-2xl p-4",
          winner
            ? "bg-white shadow-[0_0_0_2px_#ff3131,0_0_40px_rgba(255,49,49,0.35)]"
            : "border-2 border-dashed border-foreground/25",
        )}
      >
        <span className={cn("h-1/2 rounded-lg", winner ? "bg-dark" : "bg-foreground/10")} />
        <span className="mt-1 h-2 w-4/5 rounded-full bg-foreground/20" />
        <span className="h-2 w-3/5 rounded-full bg-foreground/20" />
        <span
          className={cn(
            "mt-auto h-7 rounded-full",
            winner
              ? "w-full bg-primary shadow-[0_0_18px_rgba(255,49,49,0.6)]"
              : "w-1/2 bg-foreground/15",
          )}
        />
      </div>
      <p className={cn("mt-4 text-base", winner ? "font-semibold" : "text-muted")}>
        {name}
      </p>
      <div className="mt-2 grid grid-cols-6 gap-1.5">
        {orders.map((i) => (
          <motion.span
            key={i}
            className={cn(
              "aspect-square rounded-full",
              i < taken ? (winner ? "bg-primary" : "bg-dark") : "bg-foreground/12",
            )}
            initial={{ scale: 0.4 }}
            whileInView={{ scale: 1 }}
            viewport={once}
            transition={{ delay: 0.3 + i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          />
        ))}
      </div>
    </div>
  );
}
