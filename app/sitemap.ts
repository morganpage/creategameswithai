import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://www.creategameswithai.com/", changeFrequency: "weekly", priority: 1 },
    { url: "https://www.creategameswithai.com/sims/money-stack", changeFrequency: "monthly", priority: 0.6 },
    { url: "https://www.creategameswithai.com/sims/paper-fold", changeFrequency: "monthly", priority: 0.6 },
  ];
}
