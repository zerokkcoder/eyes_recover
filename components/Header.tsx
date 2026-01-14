"use client";
import React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

/**
 * 顶部导航栏组件
 * 包含 Logo、导航链接和语言切换
 */
export function Header() {
  const { dict, locale, setLocale } = useLanguage();

  /**
   * 语言选择下拉组件
   * 提供 English 与 中文 的选择，并在变更时更新全局语言
   */
  function LanguageSelect() {
    return (
      <select
        value={locale}
        onChange={(e) => setLocale(e.target.value as any)}
        aria-label="Language"
        style={{
          padding: "6px 10px",
          marginLeft: 12,
          background: "transparent",
          border: "1px solid var(--border-color)",
          color: "var(--text-secondary)",
          fontSize: "0.9rem",
          borderRadius: 6,
          outline: "none",
          cursor: "pointer",
        }}
      >
        <option value="en">English</option>
        <option value="zh">中文</option>
      </select>
    );
  }

  return (
    <header className="header">
      <div className="container header-container">
        <Link href="/" className="logo-link">
          <span style={{ fontSize: "1.5rem" }}>👁️</span>
          <span className="logo-text">{dict.common.appName}</span>
        </Link>
        <nav className="nav-menu">
          <Link href="/training" className="nav-link">
            {dict.common.nav.training}
          </Link>
          <Link href="/exercises" className="nav-link">
            {dict.common.nav.exercises}
          </Link>
          <Link href="/tests/vision" className="nav-link">
            {dict.common.nav.test}
          </Link>
          <Link href="/records" className="nav-link">
            {dict.common.nav.records}
          </Link>
          <LanguageSelect />
        </nav>
      </div>
    </header>
  );
}
