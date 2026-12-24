import Link from "next/link";
import { IconCheck } from "@tabler/icons-react";
import { pricing } from "@/lib/data";
import { cn } from "@/lib/utils";

export function PricingCards() {
  return (
    <div className="grid items-start gap-5 lg:grid-cols-3">
      {pricing.map((p, i) => (
        <div
          key={p.name}
          className={cn(
            "flex h-full flex-col rounded-[28px] p-7 md:p-9",
            p.recommended
              ? "bg-dark bg-[radial-gradient(26rem_20rem_at_100%_0%,rgba(255,49,49,0.45),transparent_70%)] text-white shadow-[0_0_0_2px_#ff3131,0_0_50px_rgba(255,49,49,0.45),0_40px_100px_-30px_rgba(255,49,49,0.6)] max-lg:order-first lg:-mt-8 lg:h-[calc(100%+4rem)] lg:pt-[4.25rem]"
              : "bg-white shadow-[0_30px_70px_-40px_rgba(24,25,25,0.5)]",
            // The first plan is still a sketch
            i === 0
              ? "border-2 border-dashed border-foreground/30"
              : !p.recommended && "border-2 border-foreground/80",
          )}
        >
          <h2 className="font-heading text-3xl font-bold tracking-[-0.03em]">
            {p.name}
          </h2>
          <p className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="font-heading text-5xl leading-none font-extrabold tracking-[-0.05em] tabular-nums md:text-6xl lg:text-5xl xl:text-6xl">
              {p.price}
            </span>
            <span className={p.recommended ? "text-white/70" : "text-muted"}>
              {p.cadence}
            </span>
          </p>
          <p
            className={cn(
              "mt-5 text-base leading-7",
              p.recommended ? "text-white/80" : "text-muted",
            )}
          >
            {p.description}
          </p>

          <ul className="mt-7 mb-10 flex flex-col gap-3.5 border-t border-current/15 pt-7">
            {p.features.map((f) => (
              <li key={f} className="flex gap-3 text-base leading-6">
                <IconCheck
                  aria-hidden
                  size={20}
                  stroke={2.5}
                  className="mt-0.5 shrink-0 text-primary"
                />
                {f}
              </li>
            ))}
          </ul>

          <Link
            href="/contact"
            className={cn("mt-auto", p.recommended ? "btn-accent" : "btn-primary")}
          >
            {p.cta}
          </Link>
        </div>
      ))}
    </div>
  );
}
