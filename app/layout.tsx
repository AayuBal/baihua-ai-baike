import type { Metadata } from "next";
import { headers } from "next/headers";
import { SiteFooter, SiteHeader } from "./components";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") || requestHeaders.get("host") || process.env.VERCEL_PROJECT_PRODUCTION_URL || "baihua-ai-baike.zzp1817242148.chatgpt.site";
  const protocol = requestHeaders.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const description = "把 AI 黑话翻译成人话，把兴趣变成职业路线。查术语、比模型、选工具、找 AI 新职业。";
  return {
    metadataBase: new URL(origin),
    title: { default: "白话 AI 小百科", template: "%s｜白话 AI 小百科" },
    description,
    applicationName: "白话 AI 小百科",
    keywords: ["AI百科", "人工智能", "大模型", "Token", "Prompt", "智能体", "MCP", "AI职业", "AIGC"],
    openGraph: { type: "website", locale: "zh_CN", siteName: "白话 AI 小百科", title: "白话 AI 小百科", description, images: [{ url: `${origin}/og.png`, width: 1731, height: 909, alt: "白话 AI 小百科：模型、工具与职业" }] },
    twitter: { card: "summary_large_image", title: "白话 AI 小百科", description, images: [`${origin}/og.png`] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        <a className="skip-link" href="#main">跳到正文</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
