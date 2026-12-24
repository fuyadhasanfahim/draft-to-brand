import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import { Container } from "../shared/container";
import { caseStudies } from "@/lib/data";
import { FillText } from "./fill-text";
import { SectionHeading } from "./section-heading";

export function WorkPreview() {
  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <SectionHeading
          title="What changed for the businesses we work with"
          link={{ href: "/work", label: "All client work" }}
        />

        <div className="mt-14 md:mt-20">
          {caseStudies.slice(0, 2).map((c) => {
            const [lead, ...rest] = c.metrics;
            return (
              <article
                key={c.slug}
                className="border-t border-foreground/15 py-12 last:pb-0 md:py-16"
              >
                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                  <p className="font-heading leading-none font-extrabold tracking-[-0.05em] tabular-nums">
                    <FillText className="text-[clamp(5.4rem,21vw,17rem)] leading-[0.85] [--outline-fill:var(--color-paper)]">
                      {lead.value}
                    </FillText>
                    <span className="mt-4 block text-xl leading-7 font-bold tracking-[-0.01em] md:text-2xl">
                      {lead.label}
                    </span>
                  </p>
                  <dl className="flex gap-10 lg:flex-col lg:gap-6 lg:text-right">
                    {rest.map((m) => (
                      <div key={m.label} className="flex flex-col-reverse justify-end gap-1">
                        <dt className="text-base text-muted">{m.label}</dt>
                        <dd className="font-heading text-4xl font-bold tracking-[-0.03em] tabular-nums">
                          {m.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-3 md:gap-12">
                  <div>
                    <h3 className="font-heading text-2xl font-bold tracking-[-0.02em]">
                      {c.client}
                    </h3>
                    <p className="mt-1 text-base text-muted">
                      {c.industry}, {c.year}
                    </p>
                    <Link
                      href={`/case-studies/${c.slug}`}
                      aria-label={`Read the ${c.client} story`}
                      className="group mt-5 inline-flex items-center gap-1.5 text-base font-semibold text-[color:var(--color-primary-text)]"
                    >
                      Read the full story
                      <IconArrowUpRight
                        size={18}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                  <Part title="Where they started" text={c.challenge} />
                  <Part title="Where they are now" text={c.result} />
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function Part({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h4 className="text-base font-semibold">{title}</h4>
      <p className="mt-2 text-base leading-7 text-muted">{text}</p>
    </div>
  );
}
