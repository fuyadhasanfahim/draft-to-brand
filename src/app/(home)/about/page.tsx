import { Container } from "@/components/shared/container";
import { DotLine } from "@/components/shared/dot-line";
import { DrawnTick } from "@/components/shared/drawn-tick";
import { PageHero } from "@/components/shared/page-hero";
import { HomeCta } from "@/components/home/cta";
import { Process } from "@/components/home/process";
import { timeline, values } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About: Our Studio",
  description:
    "Draft To Brand is a digital marketing and brand management studio from Gaibandha, Bangladesh.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        lines={["It started with one", "founder and a laptop"]}
        intro="Draft To Brand is a marketing and brand management studio from Bangladesh. We work with clinics, IT firms, shops and local businesses that want a plan they can follow."
      >
        <DotLine row className="mt-16 md:mt-24">
          {timeline.map((t) => (
            <div key={t.year}>
              <p className="font-heading text-6xl leading-none font-extrabold tracking-[-0.05em] tabular-nums md:text-7xl">
                {t.year}
              </p>
              <h2 className="mt-4 font-heading text-2xl font-bold tracking-[-0.02em]">
                {t.title}
              </h2>
              <p className="mt-2 max-w-sm text-base leading-7 text-white/70">
                {t.description}
              </p>
            </div>
          ))}
        </DotLine>
      </PageHero>

      <section className="py-24 md:py-36">
        <Container>
          <p className="max-w-5xl font-heading text-[2rem] leading-[1.12] font-bold tracking-[-0.035em] text-balance md:text-[3.5rem]">
            A small business deserves the same quality of marketing as a big
            one. That belief is why this studio exists.
          </p>
          <p className="mt-8 max-w-xl text-lg leading-7 text-muted">
            The person who plans your strategy is also the one who reports what it
            did, with the real numbers.
          </p>
        </Container>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <h2 className="font-heading text-4xl leading-[1.02] font-bold tracking-[-0.035em] text-balance md:text-6xl lg:col-span-4">
            How we make decisions
          </h2>
          <ul className="grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:col-span-8">
            {values.map((v) => (
              <li key={v.title}>
                <DrawnTick className="w-12" />
                <h3 className="mt-5 font-heading text-2xl leading-tight font-bold tracking-[-0.025em] md:text-[1.75rem]">
                  {v.title}
                </h3>
                <p className="mt-2 text-lg leading-7 text-muted">
                  {v.description}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Process />

      <div className="pt-24 md:pt-32">
        <HomeCta />
      </div>
    </>
  );
}
