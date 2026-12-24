import { Container } from "../shared/container";

const clients = [
  "TSC",
  "The Ultimate Tooth Station",
  "Cut Out Pixel",
  "Family Rialto",
  "An Nisa's World",
  "Cholo Academy",
  "Bindu IT",
  "Bindu Mart",
  "Fuyad Hasan Fahim",
];

export function Clients() {
  return (
    <section className="py-16 md:py-20">
      <Container className="grid gap-8 lg:grid-cols-[260px_1fr] lg:gap-16">
        <p className="text-base leading-6 text-muted">
          12 brands in 4 categories are growing with us right now, and we work
          with businesses in 14 countries.
        </p>
        <ul className="flex flex-wrap gap-x-9 gap-y-3 font-heading text-2xl font-bold tracking-[-0.02em] md:text-[1.75rem]">
          {clients.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
