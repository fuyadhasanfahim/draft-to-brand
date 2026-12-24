import { Container } from "../shared/container";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "./section-heading";

export function Testimonials() {
  const [lead, ...rest] = testimonials;

  return (
    <section className="py-24 md:py-32">
      <Container>
        <SectionHeading title="What clients say about working with us" />

        <figure className="mt-14 md:mt-20">
          <blockquote className="max-w-5xl font-heading text-[1.75rem] leading-[1.2] font-bold tracking-[-0.03em] text-balance md:text-5xl md:leading-[1.12]">
            {lead.quote}
          </blockquote>
          <figcaption className="mt-6 text-lg text-muted">{lead.name}</figcaption>
        </figure>

        <div className="mt-16 gap-x-12 sm:columns-2 md:mt-20 lg:columns-3">
          {rest.map((t) => (
            <figure
              key={t.name}
              className="mb-10 break-inside-avoid border-t border-foreground/15 pt-5"
            >
              <blockquote className="text-lg leading-7">{t.quote}</blockquote>
              <figcaption className="mt-4 text-base text-muted">
                {t.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
