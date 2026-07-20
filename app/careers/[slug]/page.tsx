import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { careers, roadmaps } from "../../data";

export function generateStaticParams() { return careers.map((item) => ({ slug: item.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const item = careers.find((x) => x.slug === slug); return item ? { title: item.name, description: item.summary } : {}; }
export default async function CareerDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const item = careers.find((x) => x.slug === slug); if (!item) notFound();
  const route = slug.includes("video") ? "ai-video" : slug.includes("designer") ? "aigc-visual" : slug === "fde" || slug === "solutions-architect" ? "fde-route" : slug.includes("governance") || slug.includes("evaluation") ? "ai-governance-route" : slug.includes("agent") ? "agent-rag" : slug.includes("engineer") || slug.includes("developer") ? "ai-engineer" : slug.includes("product") ? "ai-pm" : "ai-literacy";
  const roadmap = roadmaps.find((x) => x.slug === route)!;
  return <article className="detail-page career-detail">
    <Link className="back-link" href="/careers">← 返回职业地图</Link>
    <header><div><span>{item.label} · AI 新职业</span><h1>{item.name}</h1><p>{item.summary}</p></div><aside><small>更适合</small><strong>{item.fit}</strong></aside></header>
    <div className="detail-layout">
      <nav className="detail-toc" aria-label="本页目录"><span>本页内容</span><a href="#daily">日常工作</a><a href="#requirements">岗位要求</a><a href="#portfolio">作品集</a><a href="#growth">发展方向</a><a href="#reality">现实提醒</a><a href="#roadmap">学习路线</a></nav>
      <div className="detail-content">
        <section className="career-daily" id="daily"><span>一天都在做什么</span><ol>{item.daily.map((x, index) => <li key={x}><b>0{index + 1}</b>{x}</li>)}</ol></section>
        <div className="career-detail-grid"><section id="requirements"><span>岗位要求</span><div className="skill-stack">{item.skills.map((x) => <b key={x}>{x}</b>)}</div></section><section><span>常用工具</span><div className="skill-stack light">{item.tools.map((x) => <b key={x}>{x}</b>)}</div></section><section className="wide" id="portfolio"><span>作品集怎么做</span><h2>{item.portfolio}</h2></section><section><span>面试提醒</span><p>{item.interview}</p></section><section id="growth"><span>发展方向</span><p>{item.growth}</p></section><section className="reality wide" id="reality"><span>现实提醒</span><h2>{item.reality}</h2></section></div>
        <section className="route-cta" id="roadmap"><div><span>推荐学习路线 · {roadmap.weeks}</span><h2>{roadmap.title}</h2><p>最终作品：{roadmap.outcome}</p></div><Link className="primary-link" href={`/roadmaps#${roadmap.slug}`}>打开路线并记录进度 →</Link></section>
      </div>
    </div>
  </article>;
}
