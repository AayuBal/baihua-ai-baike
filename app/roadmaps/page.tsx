import type { Metadata } from "next";
import { RoadmapProgress } from "../client";
import { PageHero } from "../components";
import { roadmaps } from "../data";

export const metadata: Metadata = { title: "学习路线", description: "8 条 AI 岗位学习路线，从认识工具到作品集与求职准备，可在本机记录进度。" };
export default function RoadmapsPage() { return <><PageHero index="06" eyebrow="LEARNING ROUTES" title="路线不是课程清单，是作品施工表。" intro="每条路线都按“认识工具—完成练习—制作作品—求职准备”推进。勾选进度只保存在当前设备。" aside="不要同时学八条路线。选一个最终作品，连续做 8—16 周，比每天追新工具更有效。" /><section className="page-section roadmap-section"><RoadmapProgress items={roadmaps} /></section></>; }
