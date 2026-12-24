import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconArrowLeft, IconArrowUpRight } from "@tabler/icons-react";
import { Container } from "@/components/shared/container";
import { CaseStudyContent } from "@/components/case-studies/case-study-content";
import { listPublishedCaseStudies } from "@/lib/case-study-service";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const caseStudies = await listPublishedCaseStudies();
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = (await listPublishedCaseStudies()).find((c) => c.slug === slug);
  if (!study) return { title: "Case study not found" };

  const title = study.seoTitle || study.title;
  const description = study.seoDescription || study.summary || undefined;
  const image = study.coverImage || siteConfig.ogImage;

  return {
    title,
    description,
    alternates: {
      canonical: `/case-studies/${study.slug}`,
      types: { "text/markdown": `/case-studies/${study.slug}.md` },
    },
    openGraph: {
      title,
      description,
      url: `${siteConfig.url}/case-studies/${study.slug}`,
      siteName: siteConfig.name,
      type: "article",
      publishedTime: study.publishedAt ?? undefined,
      modifiedTime: study.updatedAt || undefined,
      images: [{ url: image, width: 1200, height: 630, alt: study.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const all = await listPublishedCaseStudies();
  const index = all.findIndex((c) => c.slug === slug);
  if (index < 0) notFound();

  const study = all[index];
  const next = all.length > 1 ? all[(index + 1) % all.length] : null;
  const facts = [
    { label: "Client", value: study.client },
    { label: "Industry", value: study.industry },
    { label: "Year", value: study.year },
  ].filter((f) => f.value);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.seoDescription || study.summary || undefined,
    image: study.coverImage || undefined,
    datePublished: study.publishedAt ?? undefined,
    dateModified: study.updatedAt || undefined,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/case-studies/${study.slug}`,
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header
        className={cn(
          "bg-ink bg-[radial-gradient(56rem_36rem_at_96%_8%,rgba(255,49,49,0.28),transparent_70%)] pt-32 text-white md:pt-40",
          study.coverImage ? "pb-40 md:pb-64" : "pb-16 md:pb-24",
        )}
      >
        <Container>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-base text-white/70 transition-colors hover:text-white"
          >
            <IconArrowLeft size={18} stroke={1.75} />
            All case studies
          </Link>
          <h1 className="mt-8 max-w-5xl font-heading text-[clamp(2.5rem,5.4vw,5rem)] leading-none font-bold tracking-[-0.04em] text-balance">
            {study.title}
          </h1>
          {study.summary && (
            <p
              className="animate-enter mt-7 max-w-2xl text-lg leading-7 text-white/75 md:text-xl md:leading-[30px]"
              style={{ animationDelay: "120ms" }}
            >
              {study.summary}
            </p>
          )}
          {study.metrics.length > 0 && (
            <dl className="mt-14 flex flex-wrap gap-x-14 gap-y-8 border-t border-white/15 pt-8 md:gap-x-20">
              {study.metrics.map((m, i) => (
                <div key={m.label} className="flex flex-col-reverse justify-end gap-2">
                  <dt className="text-base text-white/70">{m.label}</dt>
                  <dd
                    className={cn(
                      "font-heading font-bold tracking-[-0.04em] tabular-nums",
                      i === 0
                        ? "text-6xl leading-none text-primary [text-shadow:0_0_40px_rgba(255,49,49,0.6)] md:text-7xl md:leading-none"
                        : "text-4xl leading-none md:self-start md:text-5xl md:leading-none",
                    )}
                  >
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </Container>
      </header>

      <Container>
        {study.coverImage && (
          // Shown whole, at its own shape: covers are often logos and screenshots
          <Image
            src={study.coverImage}
            alt={study.title}
            width={1600}
            height={1200}
            preload
            sizes="(min-width: 1024px) 800px, 100vw"
            className="relative z-10 -mt-24 h-auto w-full rounded-[28px] bg-paper shadow-[0_40px_90px_-40px_rgba(24,25,25,0.6)] md:-mt-44 lg:ml-auto lg:w-[calc(66.667%-1.3rem)]"
          />
        )}

        <div className="grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <dl className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-base text-muted">{f.label}</dt>
                    <dd className="mt-1 font-heading text-xl font-bold tracking-[-0.02em]">
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <Link href="/contact" className="btn-accent mt-10">
                Talk about your business
              </Link>
            </div>
          </aside>
          <div className="max-w-2xl lg:col-span-8">
            <CaseStudyContent content={study.content} />
          </div>
        </div>
      </Container>

      {next && (
        <Container>
          <Link
            href={`/case-studies/${next.slug}`}
            className="group flex items-end justify-between gap-8 rounded-[28px] bg-paper p-8 transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(255,49,49,0.4),0_30px_70px_-30px_rgba(255,49,49,0.55)] md:p-14"
          >
            <span>
              <span className="text-base text-muted">Next, {next.client}</span>
              <span className="mt-3 block max-w-3xl font-heading text-3xl leading-[1.05] font-bold tracking-[-0.03em] text-balance md:text-5xl">
                {next.title}
              </span>
            </span>
            <IconArrowUpRight
              aria-hidden
              size={44}
              stroke={1.5}
              className="shrink-0 text-primary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </Container>
      )}
    </article>
  );
}
