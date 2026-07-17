import Link from "next/link";

const navigation = [
  ["百科", "/baike"],
  ["模型", "/models"],
  ["榜单", "/rankings"],
  ["工具", "/tools"],
  ["职业", "/careers"],
  ["路线", "/roadmaps"],
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="白话 AI 小百科首页">
        <span className="brand-mark">白</span>
        <span><strong>白话 AI 小百科</strong><small>NO JARGON, JUST AI</small></span>
      </Link>
      <nav aria-label="主导航">
        {navigation.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <Link className="header-cta" href="/careers#quiz">测测适合岗位 →</Link>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <span className="eyebrow">一份持续更新的中文 AI 手册</span>
        <h2>先听懂，再选工具；<br />先做作品，再谈风口。</h2>
      </div>
      <div className="footer-links">
        <Link href="/methodology">方法与来源</Link>
        <Link href="/baike">查词</Link>
        <Link href="/models">选模型</Link>
        <Link href="/careers">找方向</Link>
        <p>榜单为 2026-07-17 快照。岗位内容仅供学习参考，不构成录用或薪资承诺。</p>
      </div>
    </footer>
  );
}

export function PageHero({ index, eyebrow, title, intro, aside }: { index: string; eyebrow: string; title: string; intro: string; aside?: string }) {
  return (
    <section className="page-hero">
      <div className="page-index">{index}</div>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
      {aside && <aside className="margin-note"><span>编辑部批注</span>{aside}</aside>}
    </section>
  );
}

export function SectionTitle({ kicker, title, action }: { kicker: string; title: string; action?: React.ReactNode }) {
  return (
    <div className="section-title">
      <div><span>{kicker}</span><h2>{title}</h2></div>
      {action}
    </div>
  );
}

export function ExternalLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return <a className={`external-link ${className}`} href={href} target="_blank" rel="noreferrer">{children}<span aria-hidden="true">↗</span></a>;
}

export function Tag({ children, tone = "ink" }: { children: React.ReactNode; tone?: "ink" | "blue" | "coral" | "lime" }) {
  return <span className={`tag tag-${tone}`}>{children}</span>;
}
