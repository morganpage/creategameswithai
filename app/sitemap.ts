import type { MetadataRoute } from "next";
import { SIMS, simPath } from "./sims/sims";

const SITE = "https://www.creategameswithai.com";
const LASTMOD = "2026-12-19";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, lastModified: LASTMOD, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/sims`, lastModified: LASTMOD, changeFrequency: "weekly", priority: 0.7 },
    ...SIMS.map((s) => ({ url: `${SITE}${simPath(s)}`, lastModified: LASTMOD, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
