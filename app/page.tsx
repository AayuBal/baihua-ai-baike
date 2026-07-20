import Link from "next/link";
import { ExternalLink, SectionTitle, Tag } from "./components";
import { GlobalSearch } from "./client";
import { careers, models, rankings, roadmaps, terms, tools } from "./data";

export default function Home() {
  const hotTerms = ["token", "prompt", "agent", "mcp", "skill", "rag", "vibe-coding", "hallucination"].map((slug) => terms.find((x) => x.slug === slug)!);
  const featuredModels = ["chatgpt", "claude", "gemini", "deepseek", "qwen", "kling"].map((slug) => models.find((x) => x.slug === slug)!);
  return (
    <>
      <section className="home-hero">
        <div className="hero-copy">
          <div className="issue-line"><span>VOL. 01</span><span>更新于 2026.07.17</span><span>给小白与转行者</span></div>
          <Tag tone="lime">不说黑话的 AI 指南</Tag>
          <h1>听不懂 <em>Token</em>？<br />想靠 AI <i>转个方向</i>？</h1>
          <p>这里不把术语越讲越玄。我们用生活里的比方，带你查清一个词、选对一个工具，再把学到的东西做成作品。</p>
          <GlobalSearch terms={terms} models={models} tools={tools} careers={careers} />
        </div>
        <aside className="hero-overview">
          <div><span>知识库概览</span><small>持续更新 · 免费查阅</small></div>
          <dl>
            <div><dt>{terms.length}</dt><dd>AI 词条</dd></div>
            <div><dt>{models.length}</dt><dd>模型产品</dd></div>
            <div><dt>{tools.length}</dt><dd>实用工具</dd></div>
            <div><dt>{careers.length}</dt><dd>职业方向</dd></div>
          </dl>
          <section><span>推荐起点</span><h2>第一次来？先用 10 分钟建立 AI 全景图。</h2><p>不用从论文开始。先听懂常见词，再选一个真实任务动手做。</p><Link href="/roadmaps#ai-literacy">打开 AI 通识路线 →</Link></section>
          <footer><span>01 查一个词</span><span>02 选一个 AI</span><span>03 做一个作品</span></footer>
        </aside>
      </section>

      <section className="three-doors page-section">
        <SectionTitle kicker="START HERE" title="你可以从三个问题开始" />
        <div className="door-grid">
          <Link href="/baike"><span>01</span><small>I DON&apos;T GET IT</small><h2>这个词<br />到底什么意思？</h2><p>Token、Agent、MCP、RAG……用 30 秒先听懂。</p><b>去查词 →</b></Link>
          <Link href="/models"><span>02</span><small>WHICH ONE</small><h2>这么多 AI<br />我该用哪个？</h2><p>按用途、地区、开放性筛选，最多三项对比。</p><b>去选模型 →</b></Link>
          <Link href="/careers"><span>03</span><small>WHAT NEXT</small><h2>学会以后<br />能做什么工作？</h2><p>看岗位要求、作品集和路线，再做职业匹配小测。</p><b>去找方向 →</b></Link>
        </div>
      </section>

      <section className="page-section hot-terms">
        <SectionTitle kicker="AI DICTIONARY" title="先把最高频的 8 个词讲清" action={<Link className="section-action" href="/baike">全部 {terms.length} 个词条 →</Link>} />
        <div className="hot-term-list">{hotTerms.map((item, index) => <Link href={`/baike/${item.slug}`} key={item.slug}><em>{String(index + 1).padStart(2, "0")}</em><div><span>{item.en}</span><h3>{item.name}</h3><p>{item.plain}</p></div><b>↗</b></Link>)}</div>
      </section>

      <section className="page-section model-sampler">
        <SectionTitle kicker="MODEL MAP" title="先分清：公司、模型和产品不是一回事" action={<Link className="section-action" href="/models">打开模型地图 →</Link>} />
        <p className="section-intro">比如 OpenAI 是公司，GPT 是模型家族，ChatGPT 是你直接使用的产品，Codex 则是面向编程的软件智能体。</p>
        <div className="sampler-grid">{featuredModels.map((item) => <Link href={`/models/${item.slug}`} key={item.slug}><span>{item.maker}</span><h3>{item.name}</h3><p>{item.summary}</p><div>{item.bestFor.slice(0, 3).map((x) => <i key={x}>{x}</i>)}</div></Link>)}</div>
      </section>

      <section className="page-section ranking-preview">
        <div className="ranking-paper">
          <div className="ranking-copy"><Tag tone="coral">排行榜不是选美冠军</Tag><h2>不同榜单，<br />回答的是不同问题。</h2><p>综合评测看能力覆盖，Arena 看真人偏好，编程榜看工具与模型的组合，视频榜则看盲测画面。不要把不同分数揉成一个“万能总分”。</p><Link href="/rankings" className="primary-link">看懂 5 张榜单 →</Link></div>
          <div className="mini-board"><div><span>综合能力参考</span><small>{rankings[0].date}</small></div>{rankings[0].rows.slice(0, 4).map((row, index) => <div className="mini-rank" key={row.name}><b>0{index + 1}</b><span>{row.name}<i><em style={{ width: `${row.width}%` }} /></i></span><strong>{row.score}</strong></div>)}<ExternalLink href={rankings[0].sourceUrl}>来源：Artificial Analysis</ExternalLink></div>
        </div>
      </section>

      <section className="page-section career-preview">
        <SectionTitle kicker="CAREER SWITCHBOARD" title="AI 不是一个岗位，而是一组新分工" action={<Link className="section-action" href="/careers#quiz">做职业匹配小测 →</Link>} />
        <div className="career-ticker">{careers.slice(0, 8).map((item, index) => <Link key={item.slug} href={`/careers/${item.slug}`}><small>{item.label}</small><strong>{item.name}</strong><span>0{index + 1}</span></Link>)}</div>
      </section>

      <section className="page-section roadmap-preview">
        <div><span className="eyebrow">LEARNING ROUTES</span><h2>少收藏“100 个工具”，<br />多完成一个能展示的作品。</h2><p>8 条路线都以最终作品为目标，进度只保存在你的浏览器，不需要注册。</p><Link className="primary-link" href="/roadmaps">选择学习路线 →</Link></div>
        <ol>{roadmaps.slice(0, 4).map((item, index) => <li key={item.slug}><b>0{index + 1}</b><span><strong>{item.title}</strong><small>{item.weeks} · {item.outcome}</small></span></li>)}</ol>
      </section>
    </>
  );
}
