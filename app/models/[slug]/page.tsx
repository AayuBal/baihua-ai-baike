import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "../../components";
import { models } from "../../data";

export function generateStaticParams() { return models.map((item) => ({ slug: item.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const item = models.find((x) => x.slug === slug); return item ? { title: item.name, description: item.summary } : {}; }
export default async function ModelDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const item = models.find((x) => x.slug === slug); if (!item) notFound();
  const metrics = [["推理", item.editorial.reasoning], ["编程", item.editorial.coding], ["中文", item.editorial.chinese], ["多模态", item.editorial.multimodal], ["性价比", item.editorial.value]] as const;
  return <article className="detail-page model-detail">
    <Link className="back-link" href="/models">← 返回模型地图</Link>
    <header><div><span>{item.maker} · {item.origin} · {item.kind}</span><h1>{item.name}</h1><p>{item.summary}</p></div><ExternalLink href={item.official} className="primary-link">访问官网</ExternalLink></header>
    <div className="detail-layout">
      <nav className="detail-toc" aria-label="本页目录"><span>本页内容</span><a href="#facts">基本信息</a><a href="#fit">场景适合度</a><a href="#caution">选择提醒</a><a href="#compare-link">加入对比</a></nav>
      <div className="detail-content">
        <section className="model-fact-strip" id="facts"><div><span>开放性</span><b>{item.openness}</b></div><div><span>常见入口</span><b>{item.access}</b></div><div><span>更适合</span><b>{item.bestFor.join(" / ")}</b></div></section>
        <div className="detail-columns two"><section id="fit"><span>编辑部场景适合度</span><p className="tiny-note">以下 1—5 分是为了帮助小白选型的编辑判断，不是第三方基准成绩。</p>{metrics.map(([label, value]) => <div className="metric detail-metric" key={label}><span>{label}</span><i><b style={{ width: `${value * 20}%` }} /></i><strong>{value}/5</strong></div>)}</section><section className="pitfall" id="caution"><span>选之前先看</span><h2>{item.caution}</h2><p>榜单与产品能力变化很快。重要项目请在自己的真实任务上做小规模盲测。</p><Link id="compare-link" className="text-link" href={`/models?ids=${item.slug}#compare`}>把它加入对比 →</Link></section></div>
      </div>
    </div>
  </article>;
}
