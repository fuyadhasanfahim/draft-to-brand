import Link from "next/link";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import { siteConfig } from "@/lib/site";
import { Container } from "../shared/container";
import { GlowLine } from "../shared/glow-line";

export function HomeCta() {
  return (
    <section>
      <Container>
        <div className="relative isolate overflow-hidden rounded-[28px] bg-[linear-gradient(to_bottom_right,#ff3131,#e62828_50%,#a01818)] p-8 pb-56 text-white shadow-[0_0_60px_rgba(255,49,49,0.35),0_40px_120px_-30px_rgba(255,49,49,0.65)] md:rounded-[40px] md:p-16 md:pb-16 lg:p-20">
          <h2 className="max-w-2xl font-heading text-5xl leading-[0.98] font-bold tracking-[-0.04em] text-balance md:text-7xl">
            Tell us where your business is stuck
          </h2>
          <p className="mt-6 max-w-md text-lg leading-7 md:text-xl md:leading-[30px]">
            In a 30-minute call we&apos;ll tell you honestly if we can help, and
            what your first 90 days could look like.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn-light">
              Book a 30-minute call
            </Link>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light"
            >
              <IconBrandWhatsapp size={20} stroke={1.75} />
              Message on WhatsApp
            </a>
          </div>
          <GlowLine
            viewBox="0 0 560 420"
            path="M20 330 C 90 210 200 150 270 200 C 335 250 290 380 210 372 C 130 362 150 240 240 185 C 330 130 430 120 530 40"
            head="M438 40 L530 40 L498 126"
            width={15}
            color="#ffffff"
            glow="#ffd0b0"
            className="pointer-events-none absolute right-6 bottom-6 -z-10 w-64 md:right-10 md:bottom-10 md:w-[34%]"
          />
        </div>
      </Container>
    </section>
  );
}
