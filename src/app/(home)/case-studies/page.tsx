import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { HomeCta } from "@/components/home/cta";
import { listPublishedCaseStudies } from "@/lib/case-study-service";
import { pageMetadata } from "@/lib/metadata";

export const revalidate = 60;

export const metadata = pageMetadata({
  title: "Case Studies",
  description:
    "The full story behind our client work: what was wrong, what we did and what changed.",
  path: "/case-studies",
});

export default async function CaseStudiesPage() {
  const caseStudies = await listPublishedCaseStudies();

  return (
    <>
      <PageHero
        lines={["How each result", "actually happened"]}
        intro="The full story behind our client work: what was wrong, what we did about it and what changed."
      />

      <section className="py-16 md:py-24">
        <Container>
          <ul>
            {caseStudies.map((c) => {
              const lead = c.metrics.at(0);
              return (
                <li
                  key={c.id}
                  className="border-b border-foreground/15 first:border-t"
                >
                  <Link
                    href={`/case-studies/${c.slug}`}
                    className="group relative grid gap-6 py-10 md:grid-cols-12 md:items-center md:gap-10 md:py-14"
                  >
                    {/* The row lights up from the left, like the line on the home page */}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 -bottom-px h-[3px] origin-left scale-x-0 rounded-full bg-primary shadow-[0_0_16px_rgba(255,49,49,0.7)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                    />
                    {lead && (
                      <p className="md:col-span-4">
                        <span className="block font-heading text-[3.25rem] leading-none font-extrabold sm:text-6xl tracking-[-0.05em] tabular-nums transition-colors duration-300 group-hover:text-primary lg:text-7xl">
                          {lead.value}
                        </span>
                        <span className="mt-2 block text-base text-muted">
                          {lead.label}
                        </span>
                      </p>
                    )}
                    <div className={lead ? "md:col-span-7" : "md:col-span-11"}>
                      <p className="text-base text-muted">
                        {[c.client, c.year].filter(Boolean).join(", ")}
                      </p>
                      <h2 className="mt-2 font-heading text-[1.75rem] leading-[1.08] font-bold tracking-[-0.03em] text-balance md:text-4xl">
                        {c.title}
                      </h2>
                      {c.summary && (
                        <p className="mt-3 line-clamp-2 max-w-xl text-lg leading-7 text-muted">
                          {c.summary}
                        </p>
                      )}
                    </div>
                    <IconArrowUpRight
                      aria-hidden
                      size={36}
                      stroke={1.5}
                      className="hidden justify-self-end text-muted transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary md:block"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <HomeCta />
    </>
  );
}
