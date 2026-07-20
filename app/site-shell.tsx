"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const THEME_KEY = "ai-baike-theme-v1";

const navigation = [
  ["百科", "/baike", "词"],
  ["模型", "/models", "模"],
  ["榜单", "/rankings", "榜"],
  ["工具", "/tools", "具"],
  ["职业", "/careers", "职"],
  ["路线", "/roadmaps", "路"],
] as const;

type Theme = "light" | "dark";

function ThemeButton({ theme, onToggle, compact = false }: { theme: Theme; onToggle: () => void; compact?: boolean }) {
  const dark = theme === "dark";
  return (
    <button className={`theme-toggle${compact ? " compact" : ""}`} type="button" onClick={onToggle} aria-pressed={dark} aria-label={dark ? "切换到明亮模式" : "切换到深色模式"}>
      <span aria-hidden="true">{dark ? "☀" : "◐"}</span>
      {!compact && <b>{dark ? "明亮模式" : "深色模式"}</b>}
    </button>
  );
}

export function SiteShell({ children, footer }: { children: React.ReactNode; footer: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const stored = localStorage.getItem(THEME_KEY);
    const nextTheme: Theme = stored === "dark" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem(THEME_KEY, nextTheme);
  };

  const nav = (mobile = false) => (
    <nav className="kb-nav" aria-label={mobile ? "移动端主导航" : "主导航"}>
      <span className="kb-nav-label">知识目录</span>
      {navigation.map(([label, href, mark]) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return <Link href={href} key={href} className={active ? "active" : ""} aria-current={active ? "page" : undefined}><i aria-hidden="true">{mark}</i><span>{label}</span><b aria-hidden="true">›</b></Link>;
      })}
    </nav>
  );

  return (
    <div className="app-shell">
      <aside className="kb-sidebar">
        <Link href="/" className="kb-brand" aria-label="白话 AI 小百科首页"><span>白</span><div><strong>白话 AI 小百科</strong><small>AI KNOWLEDGE BASE</small></div></Link>
        {nav()}
        <div className="kb-sidebar-bottom">
          <Link className="quiz-shortcut" href="/careers#quiz"><span>职业小测</span><b>找到适合你的 AI 方向 →</b></Link>
          <Link className={`method-link${pathname === "/methodology" ? " active" : ""}`} href="/methodology">方法与来源</Link>
          <ThemeButton theme={theme} onToggle={toggleTheme} />
        </div>
      </aside>

      <header className="mobile-header">
        <Link href="/" className="mobile-brand" aria-label="白话 AI 小百科首页"><span>白</span><strong>白话 AI 小百科</strong></Link>
        <div><ThemeButton theme={theme} onToggle={toggleTheme} compact /><button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? "关闭导航菜单" : "打开导航菜单"} onClick={() => setMenuOpen((open) => !open)}><span /><span /><span /></button></div>
      </header>

      {menuOpen && <button className="drawer-backdrop" type="button" aria-label="关闭导航菜单" onClick={() => setMenuOpen(false)} />}
      <aside id="mobile-navigation" className={`mobile-drawer${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen} inert={!menuOpen}>
        <div className="drawer-head"><span>浏览知识库</span><button type="button" aria-label="关闭导航菜单" onClick={() => setMenuOpen(false)}>×</button></div>
        {nav(true)}
        <Link className="quiz-shortcut" href="/careers#quiz"><span>职业小测</span><b>找到适合你的 AI 方向 →</b></Link>
        <Link className="method-link" href="/methodology">方法与来源</Link>
      </aside>

      <div className="shell-content">{children}{footer}</div>
    </div>
  );
}
