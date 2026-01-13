import "./globals.css";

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
      <body>
        <header className="header">
          <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
            <a href="/" style={{ fontSize: '1.25rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '1.5rem' }}>👁️</span> Eyes Recover
            </a>
            <nav style={{ display: "flex", gap: 8 }}>
              <a href="/exercises" className="nav-link">互动练习</a>
              <a href="/plan" className="nav-link">训练计划</a>
              <a href="/records" className="nav-link">训练记录</a>
            </nav>
          </div>
        </header>
        <main className="container" style={{ padding: '32px 16px', minHeight: 'calc(100vh - 160px)' }}>
          {children}
        </main>
        <footer className="footer">
          <div className="container">
            <p style={{ marginBottom: 8 }}>本网站不替代医疗诊疗；若有症状请及时就医</p>
            <p style={{ fontSize: '0.8rem', color: '#CBD5E0' }}>© 2024 Eyes Recover Scientific Training</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
