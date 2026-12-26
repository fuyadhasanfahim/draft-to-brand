import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { HomeCta } from "@/components/home/cta";
import { SectionHeading } from "@/components/home/section-heading";
import { MainService } from "@/components/services/main-service";
import {
  AdTest,
  FollowUp,
  IdentityKit,
  OneStory,
  Positioning,
  Roadmap,
} from "@/components/services/visuals";
import {
  clientsFor,
  coreService,
  otherServices,
  pricing,
  services,
  servicesIntro,
} from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Services: Social Media Management, Ads and Branding",
  description:
    "Social media management, paid advertising, brand identity, content, marketing strategy, lead generation and SaaS consultancy from one team in Bangladesh.",
  path: "/services",
});

// The sheets go from draft paper to full brand colour down the page
const sheets: Record<string, { sheet: string; dark?: boolean; panel: string; visual: ReactNode }> = {
  "digital-marketing-paid-advertising": {
    sheet: "bg-draft border-2 border-dashed border-foreground/30",
    panel: "bg-ink text-white",
    visual: <AdTest />,
  },
  "brand-strategy-identity": {
    sheet: "bg-paper",
    panel: "bg-white",
    visual: <IdentityKit />,
  },
  "content-strategy-marketing": {
    sheet: "bg-[#e8e6e2]",
    panel: "bg-white",
    visual: <OneStory />,
  },
  "marketing-strategy-consultancy": {
    sheet: "bg-ink text-white",
    dark: true,
    panel: "bg-white/8",
    visual: <Roadmap />,
  },
  "lead-generation": {
    sheet:
      "bg-ink bg-[linear-gradient(to_bottom_right,#181919_10%,#5a1717)] text-white",
    dark: true,
    panel: "bg-white/8",
    visual: <FollowUp />,
  },
  "saas-product-marketing": {
    sheet: "bg-[linear-gradient(to_bottom_right,#e02828,#a81a1a)] text-white",
    dark: true,
    panel: "bg-white text-foreground",
    visual: <Positioning />,
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        lines={["Seven services.", "One growth direction."]}
        intro={servicesIntro}
        aside={
          <nav aria-label="Services on this page">
            <ul>
              {services.map((s, i) => (
                <li key={s.slug} className="border-t border-white/15 last:border-b">
                  <Link
                    href={`#${s.slug}`}
                    className="group flex items-baseline justify-between gap-6 py-3"
                  >
                    <span className="font-heading text-xl leading-6 font-bold tracking-[-0.02em] transition-colors group-hover:text-primary">
                      {s.title}
                    </span>
                    <span className="shrink-0 text-base text-white/60 tabular-nums">
                      {i === 0 ? "Core service" : i + 1}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <section id={coreService.slug} className="scroll-mt-24 pt-16 md:pt-24">
        <Container>
          <MainService href="/contact" label="Book a 30-minute call" />
        </Container>
      </section>

      <section className="pt-24 pb-20 md:pt-36 md:pb-28">
        <Container>
          <SectionHeading
            title="Six more ways we help you grow"
            intro="Pick what your business needs now. The same team handles all of it."
          />
          <ol className="mt-12 flex flex-col gap-5 md:mt-16">
            {otherServices.map((s, i) => {
              const { sheet, dark, panel, visual } = sheets[s.slug];
              const clients = clientsFor(s.slug);
              return (
                // Each sheet lands on the one before it, when the screen is tall enough
                <li
                  key={s.slug}
                  id={s.slug}
                  style={{ top: `${6 + i * 0.75}rem` }}
                  className={cn(
                    "scroll-mt-24 rounded-[28px] shadow-[0_-10px_30px_-24px_rgba(24,25,25,0.6)] md:rounded-[40px] lg:[@media(min-height:720px)]:sticky",
                    sheet,
                  )}
                >
                  <article className="grid items-center gap-10 p-7 md:p-12 lg:min-h-[35rem] lg:grid-cols-12 lg:gap-14 lg:p-14">
                    <div className="lg:col-span-7">
                      <p
                        className={cn(
                          "font-heading text-6xl leading-none font-extrabold tracking-[-0.05em] tabular-nums md:text-7xl",
                          !dark && "text-primary",
                        )}
                      >
                        {i + 2}
                      </p>
                      <h3 className="mt-6 font-heading text-[2.35rem] leading-[1.02] font-bold tracking-[-0.04em] text-balance md:text-6xl">
                        {s.title}
                      </h3>
                      <p
                        className={cn(
                          "mt-4 max-w-xl text-lg leading-7 md:text-xl md:leading-[30px]",
                          dark ? "text-white/85" : "text-muted",
                        )}
                      >
                        {s.summary}
                      </p>
                      <ul className="mt-7 grid max-w-xl gap-x-8 sm:grid-cols-2">
                        {s.includes.map((item) => (
                          <li
                            key={item}
                            className={cn(
                              "border-t py-2.5 text-lg font-semibold",
                              dark ? "border-white/25" : "border-foreground/15",
                            )}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                      {clients.length > 0 && (
                        <p
                          className={cn(
                            "mt-5 max-w-xl text-base leading-6",
                            dark ? "text-white/85" : "text-muted",
                          )}
                        >
                          Done for {new Intl.ListFormat("en").format(clients)}
                        </p>
                      )}
                    </div>
                    <div
                      aria-hidden
                      className={cn("rounded-[24px] p-6 md:p-8 lg:col-span-5", panel)}
                    >
                      {visual}
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <Container className="flex flex-col items-start justify-between gap-6 pb-20 md:flex-row md:items-center md:pb-28">
        <p className="max-w-2xl font-heading text-2xl leading-tight font-bold tracking-[-0.025em] text-balance md:text-4xl">
          Monthly plans start at {pricing[0].price}, and every package is listed
          in full.
        </p>
        <Link href="/pricing" className="btn-secondary shrink-0">
          See pricing
        </Link>
      </Container>

      <HomeCta />
    </>
  );
}
