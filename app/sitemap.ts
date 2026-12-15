import type { MetadataRoute } from "next";
import { SIMS, simPath } from "./sims/sims";

const SITE = "https://www.creategameswithai.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/sims`, changeFrequency: "weekly", priority: 0.7 },
    ...SIMS.map((s) => ({ url: `${SITE}${simPath(s)}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
