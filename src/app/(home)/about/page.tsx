import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { DotLine } from "@/components/shared/dot-line";
import { DrawnTick } from "@/components/shared/drawn-tick";
import { PageHero } from "@/components/shared/page-hero";
import { HomeCta } from "@/components/home/cta";
import { Process } from "@/components/home/process";
import { ceo, timeline, values } from "@/lib/data";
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
          <p className="mt-4 max-w-xl text-lg leading-7 text-muted">
            In 2026 we started working with international clients, and their
            good reviews followed.
          </p>
        </Container>
      </section>

      <section className="pb-24 md:pb-36">
        <Container className="grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
          {/* The portrait stands a head taller than its panel */}
          <div className="pt-24 lg:col-span-5">
            <div className="relative h-[26rem] rounded-[28px] bg-[linear-gradient(to_bottom_right,#f02d2d,#a01818)] md:h-[32rem] md:rounded-[40px]">
              <div className="absolute inset-x-0 -top-24 bottom-0 flex justify-center overflow-hidden rounded-b-[28px] md:rounded-b-[40px]">
                <Image
                  {...ceo.photo}
                  alt={`The ${ceo.role} of Draft To Brand`}
                  sizes="420px"
                  className="h-[34rem] w-auto max-w-none shrink-0 md:h-[42rem]"
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="font-heading text-4xl leading-[1.02] font-bold tracking-[-0.035em] text-balance md:text-6xl">
              Meet our CEO and founder
            </h2>
            <div className="mt-6 flex max-w-xl flex-col gap-4 text-lg leading-7 text-muted">
              <p>
                Draft To Brand began in Gaibandha in 2024 as a practice of one.
                Our founder did the strategy, the content and the client work
                from a single laptop, because small businesses deserve good
                marketing too.
              </p>
              <p>
                Clinics and IT firms came first. In 2026 the work crossed the
                border, and Dawat Restaurant in Italy became our international
                client.
              </p>
              <p>
                There is a team now, and the rule from the first year still
                holds: decide who it is for before anything gets designed, then
                report what it did with the real numbers.
              </p>
            </div>
            <Link href="/team" className="btn-secondary mt-8">
              Meet the team
            </Link>
          </div>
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
