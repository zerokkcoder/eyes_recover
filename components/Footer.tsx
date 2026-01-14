"use client";
import React from "react";
import { useLanguage } from "@/components/LanguageProvider";

/**
 * 底部页脚组件
 */
export function Footer() {
  const { dict } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <p style={{ marginBottom: 8 }}>{dict.common.footer.disclaimer}</p>
        <p style={{ fontSize: "0.8rem", color: "#CBD5E0" }}>
          {dict.common.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
