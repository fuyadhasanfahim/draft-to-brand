import Image from "next/image";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { FillText } from "@/components/home/fill-text";
import { HomeCta } from "@/components/home/cta";
import { caseStudies } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Work: Client Results",
  description:
    "Where our clients started, what we did and the numbers that changed.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        lines={["Where they started,", "where they are now"]}
        intro="Businesses that came to us with good work and no system around it, and the numbers that moved."
        aside={
          <ul>
            {caseStudies.map((c) => (
              <li
                key={c.slug}
                className="border-t border-white/15 last:border-b"
              >
                <Link
                  href={`#${c.slug}`}
                  className="group flex items-baseline justify-between gap-6 py-4"
                >
                  <span className="text-lg text-white/80 transition-colors group-hover:text-white">
                    {c.client}
                  </span>
                  <span className="shrink-0 font-heading text-2xl font-bold tracking-[-0.03em] transition group-hover:text-primary group-hover:[text-shadow:0_0_24px_rgba(255,49,49,0.8)]">
                    {c.metrics[0].value}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        }
      />

      {caseStudies.map((c, i) => {
        const [lead, ...rest] = c.metrics;
        const flipped = i % 2 === 1;
        return (
          <article
            key={c.slug}
            id={c.slug}
            className={cn("scroll-mt-10 py-20 md:py-32", flipped && "bg-paper")}
          >
            <Container>
              <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                <div
                  className={cn("relative lg:col-span-6", flipped && "lg:order-2")}
                >
                  {/* The draft outline the finished piece sits on */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-0 rounded-[28px] border-2 border-dashed border-foreground/25",
                      flipped
                        ? "translate-x-3 translate-y-3 md:translate-x-5 md:translate-y-5"
                        : "-translate-x-3 translate-y-3 md:-translate-x-5 md:translate-y-5",
                    )}
                  />
                  <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-40px_rgba(24,25,25,0.55)]">
                    {c.image && (
                      <Image
                        src={c.image}
                        alt={`${c.client}, ${c.industry}`}
                        fill
                        sizes="(min-width: 1024px) 600px, 100vw"
                        className="object-cover"
                        loading={i === 0 ? "eager" : "lazy"}
                      />
                    )}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <p className="text-lg text-muted">
                    {c.client}, {c.year}
                  </p>
                  <h2 className="mt-2 font-heading text-3xl leading-[1.05] font-bold tracking-[-0.035em] text-balance md:text-[2.75rem]">
                    {c.title}
                  </h2>
                  <p className="mt-10 font-heading font-extrabold tracking-[-0.05em] tabular-nums">
                    <FillText
                      className={cn(
                        flipped && "[--outline-fill:var(--color-paper)]",
                        lead.value.length > 6
                          ? "text-[clamp(3rem,6vw,5rem)]"
                          : "text-[clamp(5rem,10vw,8.5rem)]",
                        "leading-[0.9]",
                      )}
                    >
                      {lead.value}
                    </FillText>
                    <span className="mt-3 block text-lg leading-7 font-bold tracking-[-0.01em]">
                      {lead.label}
                    </span>
                  </p>
                  <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-6">
                    {rest.map((m) => (
                      <div
                        key={m.label}
                        className="flex flex-col-reverse justify-end gap-1"
                      >
                        <dt className="text-base text-muted">{m.label}</dt>
                        <dd className="font-heading text-3xl font-bold tracking-[-0.03em] tabular-nums">
                          {m.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="mt-16 grid gap-10 border-t border-foreground/15 pt-10 md:grid-cols-3 md:gap-12">
                {[
                  { title: "Where they started", text: c.challenge },
                  { title: "What we did", text: c.strategy },
                  { title: "Where they are now", text: c.result },
                ].map((part) => (
                  <div key={part.title}>
                    <h3 className="font-heading text-xl font-bold tracking-[-0.02em]">
                      {part.title}
                    </h3>
                    <p className="mt-3 text-base leading-7 text-muted">
                      {part.text}
                    </p>
                  </div>
                ))}
              </div>
            </Container>
          </article>
        );
      })}

      <Container className="flex flex-col items-start justify-between gap-6 pb-20 md:flex-row md:items-center md:pb-28">
        <p className="max-w-xl font-heading text-2xl leading-tight font-bold tracking-[-0.025em] md:text-3xl">
          Want the long version, step by step?
        </p>
        <Link href="/case-studies" className="btn-secondary group">
          Read the case studies
          <IconArrowUpRight
            size={18}
            stroke={1.75}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </Container>

      <HomeCta />
    </>
  );
}
