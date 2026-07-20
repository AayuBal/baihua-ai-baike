import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || "baihua-ai-baike.zzp1817242148.chatgpt.site";
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `https://${host}/sitemap.xml` };
}
