import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", allow: "/" }, sitemap: "https://baihua-ai-baike.zzp1817242148.chatgpt.site/sitemap.xml" }; }
