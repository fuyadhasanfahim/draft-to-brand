"use client";

import { useState } from "react";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import {
  caseStudies,
  dawat,
  industries,
  projects,
  type Industry,
  type Project,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { Container } from "../shared/container";
import { ProjectArt } from "./project-art";

// Dawat has its own section above this list
const listed = projects.filter((p) => p !== dawat);
const filters = industries
  .map((name) => ({
    name,
    count: listed.filter((p) => p.industries.includes(name)).length,
  }))
  .filter((f) => f.count > 0);

export function ProjectList() {
  const [industry, setIndustry] = useState<Industry | null>(null);
  const shown = industry
    ? listed.filter((p) => p.industries.includes(industry))
    : listed;
  const featured = shown.filter((p) => p.featured);
  const more = shown.filter((p) => !p.featured);

  return (
    <section className="py-20 md:py-28">
      <Container>
        <h2 className="max-w-4xl font-heading text-4xl leading-[1.02] font-bold tracking-[-0.035em] text-balance md:text-6xl">
          Find a business like yours
        </h2>
        <div
          role="group"
          aria-label="Filter by industry"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {[{ name: null, count: listed.length }, ...filters].map((f) => {
            const on = f.name === industry;
            return (
              <button
                key={f.name ?? "all"}
                type="button"
                aria-pressed={on}
                onClick={() => setIndustry(f.name)}
                className={cn(
                  "cursor-pointer rounded-full border-2 px-5 py-2.5 text-base font-semibold transition-colors",
                  on
                    ? "border-foreground bg-foreground text-white"
                    : "border-dashed border-foreground/30 hover:border-primary",
                )}
              >
                {f.name ?? "All industries"}{" "}
                <span className={cn("tabular-nums", on ? "text-white/70" : "text-muted")}>
                  {f.count}
                </span>
              </button>
            );
          })}
        </div>

        <div key={industry ?? "all"} className="animate-enter">
          {featured.length > 0 && (
            <ul className="mt-12 md:mt-16">
              {featured.map((p) => (
                <FeaturedProject key={p.slug} project={p} />
              ))}
            </ul>
          )}

          {more.length > 0 && (
            <>
              <h3 className="mt-16 font-heading text-3xl font-bold tracking-[-0.03em] md:mt-20 md:text-4xl">
                {featured.length > 0 ? "We have also worked with" : "Who we worked with"}
              </h3>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {more.map((p) => (
                  <li
                    key={p.slug}
                    id={p.slug}
                    className="group flex scroll-mt-32 flex-col overflow-hidden rounded-[28px] bg-paper"
                  >
                    <ProjectArt slug={p.slug} className="h-40" iconClassName="h-24" />
                    <div className="p-6">
                      <h4 className="font-heading text-2xl font-bold tracking-[-0.03em]">
                        {p.client}
                      </h4>
                      <p className="mt-1 text-base text-muted">{p.kind}</p>
                      {p.summary && (
                        <p className="mt-4 text-base leading-6">{p.summary}</p>
                      )}
                      <ul className="mt-4 border-t border-foreground/15 pt-3 text-base leading-7 text-muted">
                        {p.services.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </Container>
    </section>
  );
}

function FeaturedProject({ project: p }: { project: Project }) {
  const study = caseStudies.find((c) => c.slug === p.study);
  return (
    <li
      id={p.slug}
      className="group grid scroll-mt-24 gap-x-10 gap-y-7 border-t border-foreground/15 py-10 md:grid-cols-12 md:py-12"
    >
      <ProjectArt
        slug={p.slug}
        className="min-h-60 rounded-[24px] shadow-[inset_0_0_0_1px_rgba(40,42,42,0.12)] md:col-span-4 lg:min-h-72"
        iconClassName="h-40 lg:h-48"
      />

      <div className={cn("md:col-span-8", p.services.length > 0 && "lg:col-span-5")}>
        <h3 className="font-heading text-4xl leading-none font-bold tracking-[-0.04em] text-balance md:text-5xl">
          {p.client}
        </h3>
        <p className="mt-3 text-lg text-muted">{p.kind}</p>
        <p className="mt-6 max-w-lg font-heading text-xl leading-7 font-bold tracking-[-0.015em]">
          {p.focus}
        </p>
        <p className="mt-2 max-w-lg text-lg leading-7 text-muted">{p.summary}</p>
        {study && (
          <>
            <dl className="mt-6 grid max-w-lg grid-cols-3 gap-x-5">
              {study.metrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse justify-end">
                  <dt className="text-sm leading-5 text-muted">{m.label}</dt>
                  <dd className="font-heading text-4xl leading-tight font-extrabold tracking-[-0.04em] text-primary tabular-nums">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
            <Link
              href={`/case-studies/${study.slug}`}
              className="mt-5 inline-flex items-center gap-1 text-base font-semibold text-[color:var(--color-primary-text)] underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
            >
              Read the full story
              <IconArrowUpRight aria-hidden size={18} />
            </Link>
          </>
        )}
      </div>

      {p.services.length > 0 && (
        <div className="md:col-span-8 md:col-start-5 lg:col-span-3 lg:col-start-auto">
          <h4 className="text-base text-muted">What we did</h4>
          <ul className="mt-2">
            {p.services.map((s) => (
              <li
                key={s}
                className="border-foreground/12 py-2.5 text-base leading-6 font-semibold not-first:border-t"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}
