import type { CaseStudyDTO } from "@/lib/case-study-schema";
import { listPublishedCaseStudies } from "@/lib/case-study-service";
import {
  caseStudies,
  ceo,
  clients,
  clientsSummary,
  compareRows,
  coreService,
  faqs,
  pricing,
  processSteps,
  projects,
  promises,
  services,
  servicesHeading,
  servicesIntro,
  stats,
  team,
  testimonials,
  timeline,
  values,
} from "@/lib/data";
import { siteConfig } from "@/lib/site";
import { tools } from "@/lib/tools";

/**
 * The site as Markdown, for AI assistants. Facts come from the same data the
 * pages use, so both versions say the same thing. next.config.ts decides who
 * gets this version.
 */
type Page = {
  title: string;
  summary: string;
  body: (studies: CaseStudyDTO[]) => string;
};

const url = (path: string) => `${siteConfig.url}${path && `/${path}`}`;
const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");
const sections = (items: { title: string; text: string }[], level = "###") =>
  items.map((i) => `${level} ${i.title}\n\n${i.text}`).join("\n\n");
const row = (cells: string[]) => `| ${cells.join(" | ")} |`;

const plans = list(
  pricing.map((p) => `**${p.name}**, ${p.price} ${p.cadence}: ${p.description}`),
);
const process = processSteps
  .map((s, i) => `${i + 1}. **${s.title}**: ${s.description}`)
  .join("\n");
const questions = sections(faqs.map((f) => ({ title: f.q, text: f.a })));
const metrics = (study: Pick<CaseStudyDTO, "metrics">) =>
  study.metrics.map((m) => `${m.label}: ${m.value}`).join(", ");
const studyLinks = (studies: CaseStudyDTO[]) =>
  list(
    studies.map((c) =>
      [
        `[${c.client}](${url(`case-studies/${c.slug}`)}): ${c.title}`,
        c.summary,
        c.metrics.length > 0 && `Results: ${metrics(c)}.`,
      ]
        .filter(Boolean)
        .join(" "),
    ),
  );

const pages: Record<string, Page> = {
  "": {
    title: "Draft To Brand",
    summary:
      "A digital marketing and brand management agency in Bangladesh. One team for social media management, paid advertising, branding, content, marketing strategy, lead generation and SaaS consultancy.",
    body: (studies) => `## At a glance

${list([
  "Based in: Gaibandha, Bangladesh",
  "Works with: clinics, IT firms, shops, e-commerce and local businesses",
  "Content languages: Bengali and English",
  `Prices: monthly plans from ${pricing[0].price}, no lock-in, ad spend is separate`,
  ...stats.map((s) => `${s.label}: ${s.value}`),
])}

${clientsSummary}

## Services

${list(services.map((s) => `**${s.title}**: ${s.summary}`))}

## Pricing

${plans}

## Client results

${studyLinks(studies)}

Clients include ${clients.join(", ")}.

## How we work

${process}

## What clients can hold us to

${list(promises.map((p) => `**${p.title}**: ${p.text}`))}

## Common questions

${questions}

## What clients say

${testimonials.map((t) => `> ${t.quote}\n>\n> ${t.name}`).join("\n\n")}`,
  },
  services: {
    title: "Services",
    summary: `${servicesHeading} ${servicesIntro}`,
    body: () =>
      sections(
        services.map((s) => ({
          title: s === coreService ? `${s.title} (our core service)` : s.title,
          text: `${s.summary}\n\n${list(s.includes)}`,
        })),
        "##",
      ),
  },
  pricing: {
    title: "Pricing",
    summary:
      "Three monthly plans and no lock-in. What you spend on ads is separate.",
    body: () => `${sections(
      pricing.map((p) => ({
        title: `${p.name}: ${p.price} ${p.cadence}`,
        text: `${p.description}\n\n${list(p.features)}`,
      })),
      "##",
    )}

## Compare the plans

${[
  row(["", ...pricing.map((p) => p.name)]),
  row(["---", "---", "---", "---"]),
  ...compareRows.map((r) => row([r.label, ...r.values])),
].join("\n")}

## Common questions

${questions}`,
  },
  work: {
    title: "Client work",
    summary:
      "Marketing, branding and business growth work across six industries. Every plan starts from the business.",
    body: () =>
      projects
        .map((p) => {
          const study = caseStudies.find((c) => c.slug === p.study);
          return [
            `## ${p.client} (${p.kind})`,
            p.focus && `Focus: ${p.focus}.`,
            p.summary,
            p.services.length > 0 && list(p.services),
            study &&
              `Results: ${metrics(study)}. Full story: ${url(`case-studies/${study.slug}`)}`,
          ]
            .filter(Boolean)
            .join("\n\n");
        })
        .join("\n\n"),
  },
  "case-studies": {
    title: "Case studies",
    summary:
      "The full story behind our client work: what was wrong, what we did and what changed.",
    body: studyLinks,
  },
  about: {
    title: "About Draft To Brand",
    summary:
      "A marketing and brand management studio from Gaibandha, Bangladesh. We work with clinics, IT firms, shops and local businesses that want a plan they can follow.",
    body: () => `A small business deserves the same quality of marketing as a big one. That belief is why this studio exists. The person who plans your strategy is also the one who reports what it did, with the real numbers.

## History

${list(timeline.map((t) => `**${t.year}, ${t.title}**: ${t.description}`))}

## CEO and founder

${ceo.text}

## How we make decisions

${list(values.map((v) => `**${v.title}**: ${v.description}`))}

## How we work

${process}`,
  },
  team: {
    title: "Team",
    summary: "The people who plan, write and measure the work at Draft To Brand.",
    body: () =>
      list(
        team.map((m) => `**${[m.name, m.role].filter(Boolean).join(", ")}**: ${m.text}`),
      ),
  },
  tools: {
    title: "Free tools",
    summary:
      "A product pricing calculator and a brand audit for shops and brands in Bangladesh. Free, in English and Bangla.",
    body: () =>
      list(tools.map((t) => `[${t.title}](${url(`tools/${t.slug}`)}): ${t.summary}`)),
  },
  contact: {
    title: "Contact",
    summary:
      "Book a 30-minute call, message us on WhatsApp or send the form. We reply within one business day.",
    body: () =>
      "In a 30-minute call we'll tell you honestly if we can help, and what your first 90 days could look like.",
  },
};

function findPage(path: string, studies: CaseStudyDTO[]): Page | undefined {
  if (Object.hasOwn(pages, path)) return pages[path];

  const tool = tools.find((t) => path === `tools/${t.slug}`);
  if (tool) {
    return {
      title: tool.title,
      summary: tool.summary,
      body: () =>
        `A free ${tool.category.toLowerCase()} tool that runs in the browser, in English and Bangla. Open it at ${url(path)}`,
    };
  }

  const study = studies.find((c) => path === `case-studies/${c.slug}`);
  if (study) {
    const facts = [
      `Client: ${study.client}`,
      study.industry && `Industry: ${study.industry}`,
      study.year && `Year: ${study.year}`,
      ...study.metrics.map((m) => `${m.label}: ${m.value}`),
    ].filter((fact) => fact !== "");
    return {
      title: study.title,
      summary: study.summary,
      body: () => `${list(facts)}\n\n${study.content}`,
    };
  }
}

/** The Markdown version of a public page, or null if there is no such page. */
export async function pageMarkdown(path: string): Promise<string | null> {
  const studies = await listPublishedCaseStudies();
  const page = findPage(path, studies);
  if (!page) return null;

  return [
    `# ${page.title}`,
    page.summary && `> ${page.summary}`,
    `Page: ${url(path)}`,
    page.body(studies),
    `## Contact Draft To Brand

${list([
  `Book a 30-minute call: ${siteConfig.calendly}`,
  `WhatsApp: ${siteConfig.whatsapp} (${siteConfig.whatsappUrl})`,
  `Email: ${siteConfig.email}`,
  `Contact form: ${url("contact")}`,
])}`,
    `## Pages

${list(
  Object.entries(pages).map(([p, { title, summary }]) => `[${title}](${url(p)}): ${summary}`),
)}`,
  ]
    .filter(Boolean)
    .join("\n\n")
    .concat("\n");
}
