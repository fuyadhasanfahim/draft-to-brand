import Image from "next/image";
import Link from "next/link";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import { ceo } from "@/lib/data";
import { siteConfig } from "@/lib/site";
import { Container } from "../shared/container";
import { GlowLine } from "../shared/glow-line";

export function HomeCta() {
  return (
    <section>
      <Container>
        {/* Room above the panel on wide screens, so the CEO stands out of it */}
        <div className="relative isolate lg:pt-24">
          <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(to_bottom_right,#f02d2d,#e02727_50%,#a01818)] p-8 pb-0 text-white shadow-[0_0_60px_rgba(255,49,49,0.35),0_40px_120px_-30px_rgba(255,49,49,0.65)] md:rounded-[40px] md:p-16 md:pb-0 lg:min-h-[34rem] lg:p-14 xl:p-20">
            <GlowLine
              viewBox="0 0 560 420"
              path="M20 330 C 90 210 200 150 270 200 C 335 250 290 380 210 372 C 130 362 150 240 240 185 C 330 130 430 120 530 40"
              head="M438 40 L530 40 L498 126"
              width={21}
              color="#ffffff"
              glow="#ffd0b0"
              className="pointer-events-none absolute right-6 bottom-24 w-[88%] sm:w-[70%] lg:right-6 lg:bottom-12 lg:w-[48%] lg:max-xl:hidden"
            />
            <div className="relative lg:max-w-[52%] xl:max-w-[56%]">
              <h2 className="font-heading text-5xl leading-[0.98] font-bold tracking-[-0.04em] text-balance md:text-7xl lg:text-6xl xl:text-7xl">
                Tell us where your business is stuck
              </h2>
              <p className="mt-6 max-w-md text-lg leading-7 md:text-xl md:leading-[30px]">
                In a 30-minute call we&apos;ll tell you honestly if we can help,
                and what your first 90 days could look like.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start xl:flex-row">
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
            </div>
            {/* Small screens: the portrait sits below the buttons, cut by the panel */}
            <div className="relative mt-10 flex h-80 items-start justify-center overflow-hidden sm:h-96 lg:hidden">
              <Portrait className="h-auto w-64 sm:w-80" />
            </div>
          </div>

          <div className="pointer-events-none absolute inset-y-0 right-[3%] hidden overflow-hidden lg:block xl:right-[9%]">
            <Portrait className="h-[104%] w-auto" />
          </div>
        </div>
      </Container>
    </section>
  );
}

function Portrait({ className }: { className: string }) {
  return (
    <Image
      {...ceo.photo}
      alt={`The ${ceo.role} of ${siteConfig.name}`}
      sizes="432px"
      className={`max-w-none ${className}`}
    />
  );
}
