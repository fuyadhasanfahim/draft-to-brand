import Link from "next/link";
import { Container } from "@/components/shared/container";
import { DotLine } from "@/components/shared/dot-line";
import { PageHero } from "@/components/shared/page-hero";
import { HomeCta } from "@/components/home/cta";
import { AdTest, Positioning } from "@/components/home/services-preview";
import { PageTest } from "@/components/services/page-test";
import { services } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Services: Brand, Meta Ads, Content and Websites",
  description:
    "Brand strategy, Meta Ads, social media, content, SEO, websites and follow-up systems from one team in Bangladesh.",
  path: "/services",
});

const groups = [
  {
    title: "Decide what you stand for",
    text: "Ads and posts only work when people can tell who you are for.",
    slugs: ["brand-identity"],
    visual: <Positioning />,
    panel: "bg-paper",
  },
  {
    title: "Get seen by the right people",
    text: "Paid ads bring customers this month. Posts, articles and search bring them next year too.",
    slugs: ["meta-ads", "social-media", "content-marketing", "seo"],
    visual: <AdTest />,
    panel:
      "bg-ink bg-[radial-gradient(30rem_20rem_at_100%_100%,rgba(255,49,49,0.35),transparent_70%)] text-white",
  },
  {
    title: "Turn visits into sales",
    text: "The page they land on, the message they get after and the second order.",
    slugs: ["web-design", "cro", "lead-gen", "automation"],
    visual: <PageTest />,
    panel: "bg-paper",
  },
].map((g) => ({
  ...g,
  services: g.slugs.map((slug) => services.find((s) => s.slug === slug)!),
}));

export default function ServicesPage() {
  return (
    <>
      <PageHero
        lines={["Everything between", "an idea and a sale"]}
        intro="Pick the part you are stuck on, or hand us all of it. The same team does the plan, the work and the report."
      >
        <nav
          aria-label="Services on this page"
          className="animate-enter mt-14 border-t border-white/15 pt-8 md:mt-20"
          style={{ animationDelay: "450ms" }}
        >
          <ul className="flex flex-wrap gap-x-8 gap-y-3 font-heading text-xl font-bold tracking-[-0.02em] text-white/60 md:text-[1.75rem] md:leading-tight">
            {groups
              .flatMap((g) => g.services)
              .map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`#${s.slug}`}
                    className="transition hover:text-white hover:[text-shadow:0_0_24px_rgba(255,49,49,0.9)]"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </PageHero>

      {groups.map((group, i) => (
        <section
          key={group.title}
          className={cn("py-20 md:py-28", i > 0 && "border-t border-foreground/12")}
        >
          <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <h2 className="font-heading text-4xl leading-[1.02] font-bold tracking-[-0.035em] text-balance md:text-[3.25rem]">
                  {group.title}
                </h2>
                <p className="mt-4 max-w-md text-lg leading-7 text-muted">
                  {group.text}
                </p>
                <div
                  aria-hidden
                  className={cn("mt-10 rounded-[28px] p-6 md:p-10", group.panel)}
                >
                  {group.visual}
                </div>
              </div>
            </div>

            <DotLine light className="self-start [--gap:4rem] lg:col-span-7">
              {group.services.map((s) => (
                <article key={s.slug} id={s.slug} className="scroll-mt-32">
                  <h3 className="font-heading text-[1.75rem] leading-tight font-bold tracking-[-0.03em] md:text-4xl">
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-lg leading-7 text-muted">
                    {s.summary}
                  </p>
                  <ul className="mt-6 grid max-w-xl text-base sm:grid-cols-2 sm:gap-x-10">
                    {s.capabilities.map((c) => (
                      <li key={c} className="border-t border-foreground/12 py-2.5">
                        {c}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </DotLine>
          </Container>
        </section>
      ))}

      <HomeCta />
    </>
  );
}
