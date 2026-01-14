import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

/**
 * 生成站点 favicon 的内联 SVG Data URL
 * 使用简洁的“眼睛”图形，避免二进制 .ico 的存储限制
 * @returns data:image/svg+xml 的可用地址
 */
function buildFaviconDataUrl(): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">` +
    `<circle cx="32" cy="32" r="30" fill="#0EA5E9"/>` +
    `<path d="M32 20c10 0 18 8 18 12s-8 12-18 12-18-8-18-12 8-12 18-12z" fill="#ffffff"/>` +
    `<circle cx="32" cy="32" r="6" fill="#111827"/>` +
    `</svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

export const metadata = {
  title: "Scientific Vision Recovery | Eyes Recover",
  description: "Evidence-based interactive training, plans, and records.",
  icons: {
    icon: buildFaviconDataUrl(),
  },
};

/**
 * 根布局组件
 * 集成语言上下文、头部与底部，并通过 metadata 注入 favicon
 * @param children 子节点内容
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <Header />
          <main className="container" style={{ padding: '32px 16px', minHeight: 'calc(100vh - 160px)' }}>
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
