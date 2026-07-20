import type { Metadata } from "next";
import { headers } from "next/headers";
import { SiteFooter } from "./components";
import { SiteShell } from "./site-shell";
import "./globals.css";
import "./knowledge-base.css";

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
    openGraph: { type: "website", locale: "zh_CN", siteName: "白话 AI 小百科", title: "白话 AI 小百科", description, images: [{ url: `${origin}/og.png`, width: 1734, height: 907, alt: "白话 AI 小百科：把 AI 黑话翻译成人话" }] },
    twitter: { card: "summary_large_image", title: "白话 AI 小百科", description, images: [`${origin}/og.png`] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("ai-baike-theme-v1");document.documentElement.dataset.theme=t==="dark"?"dark":"light"}catch(e){document.documentElement.dataset.theme="light"}` }} /></head>
      <body>
        <a className="skip-link" href="#main">跳到正文</a>
        <SiteShell footer={<SiteFooter />}><main id="main">{children}</main></SiteShell>
      </body>
    </html>
  );
}
