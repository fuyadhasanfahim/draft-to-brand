import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import { caseStudies, projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Container } from "../shared/container";
import { ProjectArt } from "../work/project-art";
import { FillText } from "./fill-text";
import { SectionHeading } from "./section-heading";

const pick = (slug: string) => projects.find((p) => p.slug === slug)!;

const lead = pick("ultimate-tooth-station");
const study = caseStudies.find((c) => c.slug === lead.study)!;
const wide = ["shikhaloy", "daily-mart"].map(pick);
const small = ["aangon-studio", "an-nisas-world", "english-care"].map(pick);

export function WorkPreview() {
  const [first, ...rest] = study.metrics;
  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <SectionHeading
          title="A clinic, a school app, a shop. No two plans alike."
          intro="We look at the business, its customers and its industry first. The plan comes after that."
          link={{ href: "/work", label: "All client work" }}
        />

        <div className="mt-14 grid gap-4 md:mt-20 lg:grid-cols-12 lg:gap-5">
          {/* The one with numbers gets the most room */}
          <Link
            href={`/case-studies/${study.slug}`}
            className="group flex flex-col overflow-hidden rounded-[28px] bg-white lg:col-span-7 lg:row-span-2 lg:rounded-[40px]"
          >
            <ProjectArt
              slug={lead.slug}
              className="min-h-72 flex-1 md:min-h-[29.5rem]"
              iconClassName="h-56 md:h-88"
            />
            <span className="block p-6 md:p-10">
              <Name project={lead} className="text-3xl md:text-[2.75rem]" />
              <span className="mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
                <span className="block font-heading font-extrabold tracking-[-0.05em] tabular-nums">
                  <FillText className="text-[clamp(5rem,11vw,8.5rem)] leading-[0.9]">
                    {first.value}
                  </FillText>
                  <span className="mt-3 block text-lg leading-6 font-bold tracking-[-0.01em]">
                    {first.label}
                  </span>
                </span>
                {rest.map((m) => (
                  <span key={m.label} className="block">
                    <span className="block font-heading text-4xl font-bold tracking-[-0.03em] tabular-nums">
                      {m.value}
                    </span>
                    <span className="mt-1 block text-base text-muted">
                      {m.label}
                    </span>
                  </span>
                ))}
              </span>
            </span>
          </Link>

          {wide.map((p, i) => {
            const dark = i === 1;
            return (
              <Link
                key={p.slug}
                href={`/work#${p.slug}`}
                className={cn(
                  "group grid overflow-hidden rounded-[28px] sm:grid-cols-[2fr_3fr] lg:col-span-5 lg:grid-cols-1 lg:grid-rows-[1fr_auto]",
                  dark ? "bg-ink text-white" : "bg-white",
                )}
              >
                <ProjectArt
                  slug={p.slug}
                  dark={dark}
                  className="min-h-44"
                  iconClassName="h-32 sm:h-36"
                />
                <span className="flex flex-col p-6 md:p-7">
                  <Name project={p} dark={dark} className="text-2xl md:text-3xl" />
                  <span
                    className={cn(
                      "mt-4 block text-base leading-6",
                      dark ? "text-white/70" : "text-muted",
                    )}
                  >
                    {p.summary}
                  </span>
                </span>
              </Link>
            );
          })}

          {small.map((p) => (
            <Link
              key={p.slug}
              href={`/work#${p.slug}`}
              className="group flex flex-col overflow-hidden rounded-[28px] bg-white lg:col-span-4"
            >
              <ProjectArt slug={p.slug} className="h-64" iconClassName="h-48" />
              <span className="block p-6 md:p-7">
                <Name project={p} className="text-2xl md:text-3xl" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Name({
  project,
  dark,
  className,
}: {
  project: Project;
  dark?: boolean;
  className?: string;
}) {
  return (
    <>
      <span className="flex items-start justify-between gap-4">
        <span
          className={cn(
            "font-heading leading-[1.05] font-bold tracking-[-0.03em]",
            className,
          )}
        >
          {project.client}
        </span>
        <IconArrowUpRight
          aria-hidden
          size={26}
          stroke={1.5}
          className="shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
        />
      </span>
      <span
        className={cn(
          "mt-1.5 block text-base",
          dark ? "text-white/70" : "text-muted",
        )}
      >
        {project.focus}
      </span>
    </>
  );
}
