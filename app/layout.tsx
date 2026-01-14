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
          <div className="container header-container">
            <a href="/" className="logo-link">
              <span style={{ fontSize: '1.5rem' }}>👁️</span>
              <span className="logo-text">Eyes Recover</span>
            </a>
            <nav className="nav-menu">
              <a href="/training" className="nav-link">每日挑战</a>
              <a href="/exercises" className="nav-link">练习库</a>
              <a href="/tests/vision" className="nav-link">视力测试</a>
              <a href="/records" className="nav-link">档案</a>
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
