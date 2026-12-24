import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/shared/page-hero";
import { PricingCards } from "@/components/pricing/pricing-cards";
import { CompareTable } from "@/components/pricing/compare-table";
import { Faq } from "@/components/pricing/faq";
import { HomeCta } from "@/components/home/cta";
import { SectionHeading } from "@/components/home/section-heading";
import { faqs } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Pricing: Monthly Plans",
  description:
    "Three monthly plans from ৳12,000. See what is in each one before you talk to us.",
  path: "/pricing",
});

// Closed answers are not in the HTML, so search engines read them from here
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        lines={["Every price is", "on this page"]}
        intro="Three monthly plans and no lock-in. What you spend on ads is separate, so you always know what goes to us and what goes to Meta."
        className="pb-52 md:pb-72"
      />

      <Container className="relative -mt-36 md:-mt-48">
        <PricingCards />
      </Container>

      <section className="pt-28 pb-20 md:pt-40 md:pb-28">
        <Container>
          <SectionHeading title="What you get in each plan" />
          <div className="mt-10 md:mt-14">
            <CompareTable />
          </div>
        </Container>
      </section>

      <section className="pb-24 md:pb-32">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <h2 className="font-heading text-4xl leading-[1.02] font-bold tracking-[-0.035em] text-balance md:text-6xl lg:col-span-5">
            Questions people ask first
          </h2>
          <div className="lg:col-span-7">
            <Faq />
          </div>
        </Container>
      </section>

      <HomeCta />
    </>
  );
}
