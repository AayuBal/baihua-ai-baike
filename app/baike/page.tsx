import type { Metadata } from "next";
import { PageHero } from "../components";
import { TermExplorer } from "../client";
import { termCategories, terms } from "../data";

export const metadata: Metadata = { title: "AI 百科", description: "60+ 个 AI 高频词条，用生活类比讲清 Token、Prompt、Agent、MCP、RAG 等概念。" };

export default function BaikePage() {
  return <><PageHero index="01" eyebrow="AI DICTIONARY" title="把 AI 黑话，翻译成人话。" intro="每个词条先用 30 秒讲懂，再补一个生活比方、使用场景和最容易踩的坑。" aside="遇到陌生词，不必从论文开始。先知道它解决什么问题，再决定要不要深挖。" /><section className="page-section catalog-section"><TermExplorer items={terms} categories={termCategories} /></section></>;
}
