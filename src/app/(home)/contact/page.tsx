import {
  IconArrowUpRight,
  IconBrandWhatsapp,
  IconCalendarEvent,
  IconMail,
} from "@tabler/icons-react";
import { Container } from "@/components/shared/container";
import { Headline } from "@/components/shared/headline";
import { ContactForm } from "@/components/contact/contact-form";
import { siteConfig } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact: Book a Call or Send a Message",
  description:
    "Book a 30-minute call, message us on WhatsApp or send the form. We reply within one business day.",
  path: "/contact",
});

const ways = [
  {
    icon: IconCalendarEvent,
    title: "Book a 30-minute call",
    text: "Pick a time that suits you.",
    href: siteConfig.calendly,
  },
  {
    icon: IconBrandWhatsapp,
    title: "Message on WhatsApp",
    text: "Best for a quick question.",
    href: siteConfig.whatsappUrl,
  },
  {
    icon: IconMail,
    title: siteConfig.email,
    text: "Best for a detailed brief.",
    href: `mailto:${siteConfig.email}`,
  },
];

export default function ContactPage() {
  return (
    // Runs straight into the footer, so it takes back the footer's top margin
    <section className="-mb-24 bg-ink bg-[radial-gradient(56rem_40rem_at_100%_20%,rgba(255,49,49,0.32),transparent_70%)] pt-32 pb-20 text-white md:-mb-32 md:pt-44 md:pb-32">
      <Container className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <Headline
            lines={["Tell us about", "your business"]}
            className="text-[clamp(2.6rem,6.2vw,5.5rem)]"
          />
          <p
            className="animate-enter mt-7 max-w-md text-lg leading-7 text-white/75 md:text-xl md:leading-[30px]"
            style={{ animationDelay: "350ms" }}
          >
            We read every message ourselves and reply within one business day.
          </p>

          <ul
            className="animate-enter mt-12 max-w-md md:mt-16"
            style={{ animationDelay: "450ms" }}
          >
            {ways.map((w) => (
              <li key={w.title} className="border-t border-white/15 last:border-b">
                <a
                  href={w.href}
                  {...(w.href.startsWith("https") && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="group flex items-center gap-5 py-5"
                >
                  <w.icon
                    aria-hidden
                    size={28}
                    stroke={1.5}
                    className="shrink-0 text-primary transition group-hover:drop-shadow-[0_0_10px_rgba(255,49,49,0.9)]"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-heading text-xl font-bold tracking-[-0.02em] break-words">
                      {w.title}
                    </span>
                    <span className="block text-base text-white/70">{w.text}</span>
                  </span>
                  <IconArrowUpRight
                    aria-hidden
                    size={24}
                    stroke={1.5}
                    className="shrink-0 text-white/50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
