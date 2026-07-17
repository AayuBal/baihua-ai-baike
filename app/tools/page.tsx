import type { Metadata } from "next";
import { PageHero } from "../components";
import { ToolExplorer } from "../client";
import { tools } from "../data";

export const metadata: Metadata = { title: "AI 工具指南", description: "Codex、Claude Code、Cursor、Gemini CLI 与主流 AIGC、自动化工具对比。" };
export default function ToolsPage() { return <><PageHero index="04" eyebrow="TOOL DESK" title="模型是大脑，工具决定怎么干活。" intro="编程智能体、AI IDE、视频平台和自动化工具解决的问题不同。先按工作方式选，再看底层模型。" aside="Claude Code 与 Codex 的比较必须写清具体模型和设置；工具体验还受权限、界面、上下文与执行环境影响。" /><section className="page-section catalog-section"><ToolExplorer items={tools} /></section></>; }
