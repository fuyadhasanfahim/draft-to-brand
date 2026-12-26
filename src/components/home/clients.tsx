import { Container } from "../shared/container";
import { clients, clientsSummary } from "@/lib/data";

export function Clients() {
  return (
    <section className="overflow-hidden py-16 md:py-20">
      <Container>
        <p className="max-w-md text-lg leading-7 text-muted">
          {clientsSummary}
        </p>
      </Container>
      {/* Two equal copies, so sliding by half the track loops without a jump */}
      <div className="animate-marquee mt-8 flex w-max hover:[animation-play-state:paused] motion-reduce:w-auto md:mt-10">
        <ClientNames />
        <ClientNames copy />
      </div>
    </section>
  );
}

function ClientNames({ copy }: { copy?: boolean }) {
  return (
    <ul
      aria-hidden={copy}
      className={`flex shrink-0 items-center font-heading text-3xl font-bold tracking-[-0.03em] whitespace-nowrap motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:gap-y-4 motion-reduce:px-6 md:text-5xl ${copy ? "motion-reduce:hidden" : ""}`}
    >
      {clients.map((name) => (
        <li key={name} className="flex items-center">
          {name}
          <span
            aria-hidden
            className="mx-6 size-2.5 shrink-0 rounded-full bg-primary md:mx-10 md:size-3.5"
          />
        </li>
      ))}
    </ul>
  );
}
