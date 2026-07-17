import type { Metadata } from "next";
import { PageHero } from "../components";
import { ModelExplorer } from "../client";
import { models } from "../data";

export const metadata: Metadata = { title: "模型与产品", description: "分清公司、模型、产品和工具，按用途筛选并对比 20 个主流 AI。" };
export default function ModelsPage() { return <><PageHero index="02" eyebrow="MODEL MAP" title="没有最好的 AI，只有更合适的。" intro="先按用途筛选，再比较开放性、使用入口、中文与多模态。最多选择三项，链接可以直接分享。" aside="产品体验不只取决于模型：搜索、记忆、工具、额度和界面都会改变结果。" /><section className="page-section catalog-section"><ModelExplorer items={models} /></section></>; }
