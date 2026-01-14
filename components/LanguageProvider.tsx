"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { dictionaries, Locale, Dictionary } from "@/lib/i18n/dictionaries";

interface LanguageContextProps {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  dict: Dictionary;
}

const LanguageContext = createContext<LanguageContextProps | null>(null);

/**
 * 语言上下文提供者
 * 管理当前语言状态并提供翻译字典
 */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en"); // 默认英文
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // 客户端挂载后读取本地存储
    const saved = localStorage.getItem("eyes-recover-locale") as Locale;
    if (saved && (saved === "en" || saved === "zh")) {
      setLocaleState(saved);
    }
    setMounted(true);
  }, []);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    localStorage.setItem("eyes-recover-locale", l);
  };

  const dict = dictionaries[locale];

  // 为了避免水合不匹配（Hydration Mismatch），我们应该在 mounted 之后再渲染
  // 或者接受初始渲染为英文。
  // 鉴于这是一个客户端组件包裹的内容，我们可以选择简单的处理方式：
  // 总是渲染 children，但 context 值会更新。
  // 注意：如果页面内容依赖 dict，在 hydration 期间必须与服务端一致（默认为 en）。
  
  return (
    <LanguageContext.Provider value={{ locale, setLocale, dict }}>
      {mounted ? children : <div style={{ visibility: "hidden" }}>{children}</div>}
    </LanguageContext.Provider>
  );
}

/**
 * 获取当前语言和字典的 Hook
 */
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
