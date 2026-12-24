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
          {/* The logo's loop and arrow, as the divider */}
          <svg
            aria-hidden
            viewBox="0 0 560 420"
            fill="none"
            stroke="currentColor"
            strokeWidth={52}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mx-6 w-9 overflow-visible text-primary md:mx-10 md:w-14"
          >
            <path d="M20 330 C 90 210 200 150 270 200 C 335 250 290 380 210 372 C 130 362 150 240 240 185 C 330 130 430 120 530 40 M400 34 L530 40 L488 160" />
          </svg>
        </li>
      ))}
    </ul>
  );
}
