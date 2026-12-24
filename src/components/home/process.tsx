import { processSteps } from "@/lib/data";
import { Container } from "../shared/container";
import { DotLine } from "../shared/dot-line";
import { SectionHeading } from "./section-heading";

export function Process() {
  return (
    <section className="bg-ink bg-[radial-gradient(50rem_26rem_at_100%_100%,rgba(255,49,49,0.24),transparent_70%)] py-24 text-white md:py-32">
      <Container>
        <SectionHeading title="How we work, from the first call onward" />
        <DotLine row className="mt-14 md:mt-20">
          {processSteps.map((step) => (
            <div key={step.number}>
              <h3 className="font-heading text-2xl font-bold tracking-[-0.02em]">
                {step.title}
              </h3>
              <p className="mt-2 max-w-md text-base leading-6 text-white/70">
                {step.description}
              </p>
            </div>
          ))}
        </DotLine>
      </Container>
    </section>
  );
}
