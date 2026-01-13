export const metadata = {
  title: "科学恢复视力训练 | Eyes Recover",
  description: "基于循证医学的互动训练、计划与记录",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body style={{ margin: 0, fontFamily: "system-ui, Arial, sans-serif" }}>
        <header
          style={{
            padding: "16px",
            borderBottom: "1px solid #eee",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <a href="/" style={{ textDecoration: "none", color: "#111" }}>
            科学恢复视力训练
          </a>
          <nav style={{ display: "flex", gap: 16 }}>
            <a href="/exercises">互动练习</a>
            <a href="/plan">训练计划</a>
            <a href="/records">训练记录</a>
          </nav>
        </header>
        <main style={{ padding: 24, maxWidth: 960, margin: "0 auto" }}>
          {children}
        </main>
        <footer
          style={{
            borderTop: "1px solid #eee",
            padding: 16,
            textAlign: "center",
            color: "#666",
          }}
        >
          本网站不替代医疗诊疗；若有症状请及时就医
        </footer>
      </body>
    </html>
  );
}
