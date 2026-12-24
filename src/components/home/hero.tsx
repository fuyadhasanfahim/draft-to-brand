import Link from "next/link";
import { Container } from "../shared/container";
import { GlowLine } from "../shared/glow-line";
import { Headline } from "../shared/headline";

const stats = [
  { value: "$5M", label: "Revenue moved for clients" },
  { value: "4.6×", label: "Average return on ad spend" },
  { value: "98%", label: "Clients who stay with us" },
  { value: "30+", label: "Brands launched" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      {/* Light source, sitting where the arrow lands */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(60rem_40rem_at_88%_38%,rgba(255,49,49,0.26),transparent_70%),radial-gradient(34rem_24rem_at_96%_30%,rgba(255,138,61,0.16),transparent_70%)]"
      />

      <Container className="pt-32 md:pt-36">
        <Headline
          lines={["We turn good businesses", "into brands people trust"]}
          className="text-[clamp(2.75rem,7.3vw,6.75rem)]"
        />

        <div
          className="animate-enter mt-8 max-w-[29rem]"
          style={{ animationDelay: "350ms" }}
        >
          <p className="text-lg leading-7 text-white/75 md:text-xl md:leading-[30px]">
            Strategy, Meta ads, content and websites from one team in
            Bangladesh. You always know what we did, what it earned and what
            happens next.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn-accent">
              Book a 30-minute call
            </Link>
            <Link href="/work" className="btn-outline-light">
              See client results
            </Link>
          </div>
        </div>
      </Container>

      <div className="pointer-events-none relative -z-10 -mt-4 -ml-[68%] w-[170%] md:-mt-[7.5rem] md:ml-0 md:w-full lg:-mt-[11.5rem] xl:-mt-[17rem] 2xl:mx-auto 2xl:max-w-[1600px]">
        <GlowLine
          viewBox="0 0 1440 492"
          path="M-40 480 C 240 482 480 452 650 362 C 772 297 905 250 966 320 C 1022 388 966 480 884 470 C 806 460 818 352 904 292 C 1014 214 1194 196 1366 64"
          head="M1262 72 L1366 64 L1330 162"
          width={15}
          pencilUntil={800}
          delay={0.5}
          className="block h-auto w-full"
        />
      </div>

      <Container>
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/15 py-8 md:mt-6 md:grid-cols-4 md:py-10">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="text-sm leading-5 text-white/70">{s.label}</dt>
              <dd className="font-heading text-4xl leading-none font-bold tracking-[-0.03em] tabular-nums md:text-5xl">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
