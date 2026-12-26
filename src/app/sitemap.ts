import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { tools } from "@/lib/tools";
import { listPublishedCaseStudies } from "@/lib/case-study-service";

const staticRoutes = [
  "",
  "/about",
  "/team",
  "/services",
  "/work",
  "/pricing",
  "/tools",
  ...tools.map((tool) => `/tools/${tool.slug}`),
  "/case-studies",
  "/contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const caseStudies = await listPublishedCaseStudies();
  const caseStudyEntries: MetadataRoute.Sitemap = caseStudies.map((c) => ({
    url: `${siteConfig.url}/case-studies/${c.slug}`,
    lastModified: new Date(c.updatedAt || now),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...caseStudyEntries];
}
