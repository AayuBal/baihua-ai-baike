"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Career, ModelProduct, Roadmap, Term, Tool } from "./data";

export function GlobalSearch({ terms, models, tools, careers }: { terms: Term[]; models: ModelProduct[]; tools: Tool[]; careers: Career[] }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const all = [
      ...terms.map((x) => ({ name: x.name, meta: `${x.en} · ${x.category}`, href: `/baike/${x.slug}`, text: `${x.name}${x.en}${x.plain}` })),
      ...models.map((x) => ({ name: x.name, meta: `${x.maker} · ${x.kind}`, href: `/models/${x.slug}`, text: `${x.name}${x.maker}${x.summary}${x.bestFor.join("")}` })),
      ...tools.map((x) => ({ name: x.name, meta: `${x.type}工具 · ${x.form}`, href: "/tools", text: `${x.name}${x.summary}${x.bestFor}` })),
      ...careers.map((x) => ({ name: x.name, meta: `${x.label} · 职业`, href: `/careers/${x.slug}`, text: `${x.name}${x.summary}${x.skills.join("")}` })),
    ];
    return all.filter((x) => x.text.toLowerCase().includes(q)).slice(0, 8);
  }, [query, terms, models, tools, careers]);

  return (
    <div className="global-search">
      <label htmlFor="home-search">你今天想弄懂什么？</label>
      <div className="search-line">
        <span aria-hidden="true">⌕</span>
        <input id="home-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="试试：Token、Agent、可灵、AI 产品经理…" autoComplete="off" />
        <kbd>搜索</kbd>
      </div>
      {query && (
        <div className="search-results" role="status">
          {results.length ? results.map((item) => (
            <Link key={`${item.href}-${item.name}`} href={item.href}><strong>{item.name}</strong><span>{item.meta}</span><b>→</b></Link>
          )) : <p>没有找到。换个更短的词试试，或者去 <Link href="/baike">百科索引</Link> 看全部内容。</p>}
        </div>
      )}
    </div>
  );
}

export function TermExplorer({ items, categories }: { items: Term[]; categories: string[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("全部");
  const filtered = useMemo(() => items.filter((item) => {
    const q = query.trim().toLowerCase();
    return (category === "全部" || item.category === category) && (!q || `${item.name}${item.en}${item.plain}`.toLowerCase().includes(q));
  }), [items, query, category]);

  return (
    <div>
      <div className="catalog-controls sticky-controls">
        <label className="input-wrap"><span>⌕</span><input aria-label="搜索百科词条" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="搜索 Token、MCP、RAG…" /></label>
        <div className="filter-row" aria-label="按词条类别筛选">
          {categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <span className="result-count">{filtered.length} 个词条</span>
      </div>
      {filtered.length ? <div className="term-grid">{filtered.map((item, index) => (
        <article className="term-card" key={item.slug}>
          <div className="card-number">{String(index + 1).padStart(2, "0")}</div>
          <span className="term-category">{item.category}</span>
          <h2><Link href={`/baike/${item.slug}`}>{item.name}</Link></h2>
          <small>{item.en}</small>
          <p>{item.plain}</p>
          <div className="term-analogy"><b>打个比方</b>{item.analogy}</div>
          <Link className="text-link" href={`/baike/${item.slug}`}>展开讲明白 →</Link>
        </article>
      ))}</div> : <EmptyState />}
    </div>
  );
}

function useQuerySelection(validSlugs: string[], key: string) {
  const [selected, setSelected] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ids = (params.get("ids") || "").split(",").filter((x) => validSlugs.includes(x)).slice(0, 3);
    setSelected(ids);
    setReady(true);
  }, [validSlugs]);
  useEffect(() => {
    if (!ready) return;
    const params = new URLSearchParams(window.location.search);
    if (selected.length) params.set("ids", selected.join(",")); else params.delete("ids");
    const next = `${window.location.pathname}${params.toString() ? `?${params}` : ""}${window.location.hash}`;
    window.history.replaceState({}, "", next);
  }, [selected, key, ready]);
  return [selected, setSelected] as const;
}

export function ModelExplorer({ items }: { items: ModelProduct[] }) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("全部");
  const [origin, setOrigin] = useState("全部");
  const slugs = useMemo(() => items.map((x) => x.slug), [items]);
  const [selected, setSelected] = useQuerySelection(slugs, "models");
  const [notice, setNotice] = useState("");
  const selectedItems = items.filter((x) => selected.includes(x.slug));
  const filtered = items.filter((item) => (kind === "全部" || item.kind === kind) && (origin === "全部" || item.origin === origin) && `${item.name}${item.maker}${item.summary}${item.bestFor.join("")}`.toLowerCase().includes(query.toLowerCase()));

  const toggle = (slug: string) => {
    if (selected.includes(slug)) { setSelected(selected.filter((x) => x !== slug)); setNotice(""); return; }
    if (selected.length >= 3) { setNotice("一次最多比较 3 项，先移除一个再添加。"); return; }
    setSelected([...selected, slug]); setNotice("");
  };

  return (
    <div>
      <div className="catalog-controls sticky-controls model-controls">
        <label className="input-wrap"><span>⌕</span><input aria-label="搜索模型或产品" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="搜索模型、公司或用途" /></label>
        <select aria-label="按类型筛选" value={kind} onChange={(e) => setKind(e.target.value)}><option>全部</option><option>通用助手</option><option>开放模型</option><option>视频生成</option></select>
        <select aria-label="按地区筛选" value={origin} onChange={(e) => setOrigin(e.target.value)}><option>全部</option><option>中国</option><option>全球</option></select>
        <span className="result-count">已选 {selected.length}/3</span>
      </div>
      {notice && <div className="inline-notice" role="alert">{notice}</div>}
      {selectedItems.length > 0 && <ModelComparison items={selectedItems} onRemove={toggle} />}
      <div className="model-grid">{filtered.map((item) => (
        <article className={`model-card ${selected.includes(item.slug) ? "selected" : ""}`} data-testid={`model-${item.slug}`} key={item.slug}>
          <div className="model-card-top"><span className="maker-stamp">{item.maker}</span><span>{item.origin} · {item.kind}</span></div>
          <h2><Link href={`/models/${item.slug}`}>{item.name}</Link></h2>
          <p>{item.summary}</p>
          <div className="chip-row">{item.bestFor.map((x) => <span key={x}>{x}</span>)}</div>
          <dl><div><dt>开放性</dt><dd>{item.openness}</dd></div><div><dt>入口</dt><dd>{item.access}</dd></div></dl>
          <div className="card-actions"><button aria-label={`${selected.includes(item.slug) ? "移出" : "加入"} ${item.name} 对比`} onClick={() => toggle(item.slug)}>{selected.includes(item.slug) ? "已加入对比 ✓" : "+ 加入对比"}</button><Link href={`/models/${item.slug}`}>详情 →</Link></div>
        </article>
      ))}</div>
    </div>
  );
}

function ModelComparison({ items, onRemove }: { items: ModelProduct[]; onRemove: (slug: string) => void }) {
  const metrics: [keyof ModelProduct["editorial"], string][] = [["reasoning", "推理"], ["coding", "编程"], ["chinese", "中文"], ["multimodal", "多模态"], ["value", "性价比"]];
  return (
    <section className="comparison-panel" id="compare">
      <div className="comparison-heading"><div><span>EDITORIAL MATRIX</span><h2>对比台</h2></div><p>彩条是编辑部场景适合度，不是第三方评测分。</p></div>
      <div className="comparison-columns" style={{ "--columns": items.length } as React.CSSProperties}>
        {items.map((item) => <article key={item.slug}>
          <button className="remove-button" onClick={() => onRemove(item.slug)} aria-label={`从对比中移除 ${item.name}`}>×</button>
          <h3>{item.name}</h3><small>{item.maker}</small>
          {metrics.map(([key, label]) => <div className="metric" key={key}><span>{label}</span><i><b style={{ width: `${item.editorial[key] * 20}%` }} /></i><strong>{item.editorial[key]}/5</strong></div>)}
          <p className="compare-caution"><b>别忽略：</b>{item.caution}</p>
        </article>)}
      </div>
    </section>
  );
}

export function ToolExplorer({ items }: { items: Tool[] }) {
  const [kind, setKind] = useState("全部");
  const slugs = useMemo(() => items.map((x) => x.slug), [items]);
  const [selected, setSelected] = useQuerySelection(slugs, "tools");
  const [notice, setNotice] = useState("");
  const visible = items.filter((x) => kind === "全部" || x.type === kind);
  const selectedItems = items.filter((x) => selected.includes(x.slug));
  const toggle = (slug: string) => {
    if (selected.includes(slug)) return setSelected(selected.filter((x) => x !== slug));
    if (selected.length >= 3) return setNotice("一次最多比较 3 个工具。");
    setNotice(""); setSelected([...selected, slug]);
  };
  return (
    <div>
      <div className="catalog-controls sticky-controls">
        <div className="filter-row">{["全部", "编程", "创作", "自动化"].map((x) => <button key={x} className={kind === x ? "active" : ""} onClick={() => setKind(x)}>{x}</button>)}</div>
        <span className="result-count">已选 {selected.length}/3</span>
      </div>
      {notice && <div className="inline-notice" role="alert">{notice}</div>}
      {selectedItems.length > 0 && <section className="tool-comparison"><div className="comparison-heading"><div><span>TOOL MATCH-UP</span><h2>工具对照表</h2></div><p>按产品形态与官方能力比较，不把底层模型成绩当成工具全部体验。</p></div><div className="table-scroll"><table><thead><tr><th>维度</th>{selectedItems.map((x) => <th key={x.slug}>{x.name}<button aria-label={`移除 ${x.name}`} onClick={() => toggle(x.slug)}>×</button></th>)}</tr></thead><tbody>{[
        ["形态", "form"], ["适合", "bestFor"], ["上手门槛", "beginner"], ["运行位置", "local"], ["MCP", "mcp"]
      ].map(([label, key]) => <tr key={label}><th>{label}</th>{selectedItems.map((x) => <td key={x.slug}>{x[key as keyof Tool]}</td>)}</tr>)}</tbody></table></div></section>}
      <div className="tool-list">{visible.map((item, index) => <article key={item.slug} data-testid={`tool-${item.slug}`} className={selected.includes(item.slug) ? "selected" : ""}>
        <div className="tool-index">{String(index + 1).padStart(2, "0")}</div><div className="tool-copy"><span>{item.type} · {item.form}</span><h2>{item.name}</h2><p>{item.summary}</p><dl><div><dt>最适合</dt><dd>{item.bestFor}</dd></div><div><dt>上手门槛</dt><dd>{item.beginner}</dd></div><div><dt>MCP</dt><dd>{item.mcp}</dd></div></dl></div>
        <div className="tool-actions"><a href={item.official} target="_blank" rel="noreferrer">官网 ↗</a><button onClick={() => toggle(item.slug)}>{selected.includes(item.slug) ? "移出对比" : "+ 对比"}</button></div>
      </article>)}</div>
    </div>
  );
}

type Axis = "creative" | "product" | "coding" | "people";
const quizQuestions: { q: string; a: { label: string; scores: Partial<Record<Axis, number>> }[] }[] = [
  { q: "拿到一个模糊问题，你最想先做什么？", a: [{ label: "画出最终效果", scores: { creative: 3 } }, { label: "访谈用户和业务", scores: { product: 3, people: 1 } }, { label: "拆成技术步骤", scores: { coding: 3 } }] },
  { q: "你愿意花时间学编程吗？", a: [{ label: "很愿意，越深入越好", scores: { coding: 3 } }, { label: "学到能做产品即可", scores: { coding: 1, product: 2 } }, { label: "更想专注创意或沟通", scores: { creative: 2, people: 2 } }] },
  { q: "哪种成就感最吸引你？", a: [{ label: "做出漂亮、打动人的作品", scores: { creative: 3 } }, { label: "产品真的有人用", scores: { product: 3 } }, { label: "复杂系统稳定跑起来", scores: { coding: 3 } }] },
  { q: "面对客户和跨团队会议，你的感觉？", a: [{ label: "喜欢，越复杂越有趣", scores: { people: 3, product: 1 } }, { label: "可以，但需要准备", scores: { people: 1 } }, { label: "更喜欢安静做技术", scores: { coding: 2 } }] },
  { q: "你更愿意连续练习哪件事？", a: [{ label: "镜头、画面和声音", scores: { creative: 3 } }, { label: "数据、流程和实验", scores: { product: 2, coding: 1 } }, { label: "代码、架构和调试", scores: { coding: 3 } }] },
  { q: "项目失败时，你通常先看什么？", a: [{ label: "用户是不是不需要", scores: { product: 3 } }, { label: "技术和数据哪里坏了", scores: { coding: 3 } }, { label: "表达是否没有打动人", scores: { creative: 3 } }] },
  { q: "你理想的一天更接近？", a: [{ label: "独立创作和打磨作品", scores: { creative: 3 } }, { label: "和人讨论、推动决策", scores: { people: 3, product: 2 } }, { label: "沉浸解决难题", scores: { coding: 3 } }] },
];

export function CareerQuiz({ items }: { items: Career[] }) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const completed = answers.length === quizQuestions.length;
  const results = useMemo(() => {
    const totals: Record<Axis, number> = { creative: 0, product: 0, coding: 0, people: 0 };
    answers.forEach((answer, index) => Object.entries(quizQuestions[index].a[answer].scores).forEach(([key, score]) => totals[key as Axis] += score || 0));
    return items.map((career) => ({ career, score: (Object.keys(totals) as Axis[]).reduce((sum, key) => sum + totals[key] * career.scores[key], 0) })).sort((a, b) => b.score - a.score).slice(0, 3);
  }, [answers, items]);
  const choose = (index: number) => { const next = [...answers, index]; setAnswers(next); if (step < quizQuestions.length - 1) setStep(step + 1); };
  const reset = () => { setAnswers([]); setStep(0); };
  return (
    <section className="quiz-box" id="quiz">
      <div className="quiz-sidebar"><span>7 QUESTIONS</span><h2>你更像哪种<br />AI 新职业？</h2><p>不采集姓名，不上传答案。结果只在这个页面里计算。</p><div className="quiz-progress"><i style={{ width: `${(answers.length / quizQuestions.length) * 100}%` }} /></div><small>{answers.length} / {quizQuestions.length}</small></div>
      <div className="quiz-main">
        {!completed ? <><span className="quiz-step">第 {step + 1} 题</span><h3>{quizQuestions[step].q}</h3><div className="answer-list">{quizQuestions[step].a.map((answer, index) => <button key={answer.label} onClick={() => choose(index)}><b>{String.fromCharCode(65 + index)}</b>{answer.label}<span>→</span></button>)}</div></> : <><span className="quiz-step">匹配结果</span><h3>最值得你先探索的 3 个方向</h3><div className="quiz-results">{results.map((result, index) => <Link href={`/careers/${result.career.slug}`} key={result.career.slug}><em>0{index + 1}</em><div><b>{result.career.name}</b><span>{result.career.summary}</span></div><strong>查看路线 →</strong></Link>)}</div><button className="reset-button" onClick={reset}>重新测一次</button></>}
      </div>
    </section>
  );
}

export function RoadmapProgress({ items }: { items: Roadmap[] }) {
  const [active, setActive] = useState(items[0].slug);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  useEffect(() => {
    try { setChecked(JSON.parse(localStorage.getItem("ai-baike-roadmap-v1") || "{}")); } catch { setChecked({}); }
    const route = window.location.hash.slice(1);
    if (items.some((item) => item.slug === route)) setActive(route);
  }, [items]);
  const update = (key: string) => { const next = { ...checked, [key]: !checked[key] }; setChecked(next); localStorage.setItem("ai-baike-roadmap-v1", JSON.stringify(next)); };
  const current = items.find((x) => x.slug === active) || items[0];
  const taskKeys = current.stages.flatMap((stage, si) => stage.tasks.map((_, ti) => `${current.slug}-${si}-${ti}`));
  const done = taskKeys.filter((key) => checked[key]).length;
  return (
    <div className="roadmap-app">
      <aside className="roadmap-tabs" aria-label="选择学习路线">{items.map((item, index) => <button className={active === item.slug ? "active" : ""} onClick={() => setActive(item.slug)} key={item.slug}><span>0{index + 1}</span><b>{item.title}</b><small>{item.weeks}</small></button>)}</aside>
      <section className="roadmap-detail">
        <div className="roadmap-head"><div><span>{current.forRole}</span><h2>{current.title}</h2><p>最终作品：{current.outcome}</p></div><div className="progress-ring"><strong>{Math.round((done / taskKeys.length) * 100)}%</strong><span>本机进度</span></div></div>
        <div className="roadmap-stages">{current.stages.map((stage, si) => <article key={stage.title}><header><span>STEP {si + 1}</span><h3>{stage.title}</h3></header>{stage.tasks.map((task, ti) => { const key = `${current.slug}-${si}-${ti}`; return <label key={key} className={checked[key] ? "done" : ""}><input type="checkbox" checked={!!checked[key]} onChange={() => update(key)} /><i aria-hidden="true">✓</i><span>{task}</span></label>; })}</article>)}</div>
      </section>
    </div>
  );
}

function EmptyState() { return <div className="empty-state"><strong>没有找到匹配内容</strong><p>试试更短的关键词，或切回“全部”分类。</p></div>; }
