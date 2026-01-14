"use client";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

/**
 * 全局 404 页面
 * 使用国际化文案，根据当前语言显示提示
 */
export default function NotFoundPage() {
  const { dict } = useLanguage();

  return (
    <section style={{ textAlign: "center", padding: "80px 16px" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: 16 }}>{dict.common.notFound.title}</h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>
        {dict.common.notFound.desc}
      </p>
      <Link href="/" className="btn btn-primary">
        {dict.common.actions.back}
      </Link>
    </section>
  );
}

