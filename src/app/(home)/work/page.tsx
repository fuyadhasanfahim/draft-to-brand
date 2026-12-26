import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import { Container } from "@/components/shared/container";
import { DrawnTick } from "@/components/shared/drawn-tick";
import { PageHero } from "@/components/shared/page-hero";
import { FillText } from "@/components/home/fill-text";
import { HomeCta } from "@/components/home/cta";
import { ProjectList } from "@/components/work/project-list";
import { dawat } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Work: Clients and Projects",
  description:
    "Marketing, branding and business growth work for restaurants, shops, schools, clinics, studios and software companies, in Bangladesh and Italy.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        lines={["Marketing, branding", "and growth, by client"]}
        intro="Restaurants, shops, schools, clinics, studios and software. We don't sell them all the same plan. Each one starts from the business, its customers and where it can grow."
      />

      <section id={dawat.slug} className="scroll-mt-20 bg-paper py-20 md:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-14">
          <div className="lg:col-span-8">
            <h2 className="font-heading text-4xl leading-none font-bold tracking-[-0.04em] md:text-6xl">
              {dawat.client}
            </h2>
            <p className="mt-3 text-lg text-muted md:text-xl">{dawat.kind}</p>
            <p className="mt-8 font-heading font-extrabold tracking-[-0.055em]">
              <FillText className="text-[clamp(7rem,27vw,21rem)] leading-[1.05] [--outline-fill:var(--color-paper)]">
                Italy
              </FillText>
            </p>
          </div>
          <div className="lg:col-span-4 lg:pb-10">
            <p className="font-heading text-2xl leading-8 font-bold tracking-[-0.02em]">
              {dawat.summary}
            </p>
            <ul className="mt-6">
              {dawat.services.map((s) => (
                <li
                  key={s}
                  className="flex items-center gap-4 border-t border-foreground/15 py-3 text-lg font-semibold"
                >
                  <DrawnTick className="w-5 shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <ProjectList />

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
