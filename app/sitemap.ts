import type { MetadataRoute } from "next";
import { careers, models, terms } from "./data";

export default function sitemap(): MetadataRoute.Sitemap {
  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const base = productionHost
    ? `https://${productionHost}`
    : "https://baihua-ai-baike.zzp1817242148.chatgpt.site";
  const staticRoutes = ["", "/baike", "/models", "/rankings", "/tools", "/careers", "/roadmaps", "/methodology"];
  return [
    ...staticRoutes.map((route) => ({ url: `${base}${route}`, lastModified: new Date("2026-07-17"), changeFrequency: "monthly" as const })),
    ...terms.map((item) => ({ url: `${base}/baike/${item.slug}`, lastModified: new Date("2026-07-17"), changeFrequency: "yearly" as const })),
    ...models.map((item) => ({ url: `${base}/models/${item.slug}`, lastModified: new Date("2026-07-17"), changeFrequency: "monthly" as const })),
    ...careers.map((item) => ({ url: `${base}/careers/${item.slug}`, lastModified: new Date("2026-07-17"), changeFrequency: "monthly" as const })),
  ];
}
