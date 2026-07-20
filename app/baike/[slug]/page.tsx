import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { terms } from "../../data";

export function generateStaticParams() { return terms.map((item) => ({ slug: item.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const item = terms.find((x) => x.slug === slug); return item ? { title: item.name, description: item.plain } : {}; }

export default async function TermDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const item = terms.find((x) => x.slug === slug); if (!item) notFound();
  const related = item.related.map((x) => terms.find((t) => t.slug === x)).filter(Boolean);
  return <article className="detail-page term-detail">
    <Link className="back-link" href="/baike">← 返回百科索引</Link>
    <header><span>{item.category} · 30 秒看懂</span><h1>{item.name}</h1><p>{item.en}</p></header>
    <div className="detail-layout">
      <nav className="detail-toc" aria-label="本页目录"><span>本页内容</span><a href="#plain">一句人话</a><a href="#analogy">打个比方</a><a href="#use">什么时候需要</a><a href="#pitfall">别混淆</a>{related.length > 0 && <a href="#related">关联词</a>}</nav>
      <div className="detail-content">
        <section className="plain-answer" id="plain"><b>一句人话</b><h2>{item.plain}</h2></section>
        <div className="detail-columns"><section id="analogy"><span>打个比方</span><h2>{item.analogy}</h2><p>这个比方用于帮助入门，并不覆盖技术实现的所有细节。</p></section><section id="use"><span>什么时候需要它</span><h2>{item.use}</h2><p>先从实际任务理解概念，比死记英文缩写更有效。</p></section><section className="pitfall" id="pitfall"><span>别混淆</span><h2>{item.pitfall}</h2><p>如果这个概念会影响费用、数据或安全，请继续查看官方文档。</p></section></div>
        {related.length > 0 && <section className="related-section" id="related"><span>顺着学下去</span><div>{related.map((x) => x && <Link key={x.slug} href={`/baike/${x.slug}`}><b>{x.name}</b><small>{x.en}</small><em>→</em></Link>)}</div></section>}
      </div>
    </div>
  </article>;
}
