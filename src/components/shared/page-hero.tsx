import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { Headline } from "./headline";

/** Dark opening for the inner pages, with room for one thing beside the headline. */
export function PageHero({
  lines,
  intro,
  aside,
  children,
  className,
}: {
  lines: string[];
  intro: string;
  aside?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-ink pt-32 pb-16 text-white md:pt-44 md:pb-24",
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(56rem_36rem_at_96%_8%,rgba(255,49,49,0.28),transparent_70%),radial-gradient(28rem_20rem_at_100%_0%,rgba(255,138,61,0.16),transparent_70%)]"
      />
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className={aside ? "lg:col-span-7" : "lg:col-span-12"}>
            <Headline
              lines={lines}
              className={
                aside
                  ? "text-[clamp(2.5rem,5.2vw,4.5rem)]"
                  : "text-[clamp(2.6rem,6.2vw,5.5rem)]"
              }
            />
            <p
              className="animate-enter mt-7 max-w-xl text-lg leading-7 text-pretty text-white/75 md:text-xl md:leading-[30px]"
              style={{ animationDelay: "350ms" }}
            >
              {intro}
            </p>
          </div>
          {aside && (
            <div
              className="animate-enter lg:col-span-5"
              style={{ animationDelay: "450ms" }}
            >
              {aside}
            </div>
          )}
        </div>
        {children}
      </Container>
    </section>
  );
}
