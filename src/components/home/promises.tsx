import Link from "next/link";
import { Container } from "../shared/container";
import { DrawnTick } from "../shared/drawn-tick";
import { promises } from "@/lib/data";

export function Promises() {
  return (
    <section className="py-24 md:py-32">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <h2 className="font-heading text-4xl leading-[1.02] font-bold tracking-[-0.035em] text-balance md:text-6xl">
              What you can hold us to
            </h2>
            <p className="mt-5 max-w-sm text-lg leading-7 text-muted">
              Trust comes from things you can check. These are ours.
            </p>
          </div>
        </div>

        <ul className="lg:col-span-7">
          {promises.map((p) => (
            <li
              key={p.title}
              className="grid grid-cols-[2.5rem_1fr] gap-4 border-foreground/12 py-8 not-first:border-t first:pt-0 md:grid-cols-[3.5rem_1fr] md:gap-6"
            >
              <DrawnTick className="mt-0.5 w-10 md:w-12" />
              <div>
                <h3 className="font-heading text-2xl leading-tight font-bold tracking-[-0.025em] md:text-[2rem]">
                  {p.title}
                </h3>
                <p className="mt-2 max-w-lg text-lg leading-7 text-muted">
                  {p.text}{" "}
                  {p.link && (
                    <Link
                      href={p.link.href}
                      className="font-semibold text-[color:var(--color-primary-text)] underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
                    >
                      {p.link.label}
                    </Link>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
