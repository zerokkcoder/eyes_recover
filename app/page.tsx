export default function HomePage() {
  return (
    <section>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: 16 }}>科学、循证的视功能训练</h1>
        <p style={{ fontSize: "1.2rem", maxWidth: 700, margin: "0 auto", color: "var(--text-secondary)" }}>
          我们依据随机对照试验与系统综述，提供用于缓解数字眼疲劳、训练集合不足、支持弱视感知学习的交互练习。
        </p>
      </div>

      <div className="grid-home">
        <div className="card card-featured col-span-2">
          <h2 style={{ fontSize: "2rem", color: "var(--primary-color)", marginBottom: 16 }}>🚀 每日训练挑战</h2>
          <p style={{ fontSize: "1.1rem", marginBottom: 32 }}>
            只需 5 分钟，完成一套完整的视力恢复流程。<br/>包含眼跳、调节灵敏度与集合训练。
          </p>
          <a href="/training" className="btn btn-primary" style={{ padding: "12px 32px", fontSize: "1.1rem" }}>开始今日训练 →</a>
        </div>
        
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <h2>🎯 单项练习</h2>
          <p style={{ flex: 1 }}>针对性强化特定视觉功能，如近远聚焦、集合/辐辏等。</p>
          <a href="/exercises" className="btn btn-secondary">浏览练习库</a>
        </div>
        
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <h2>📊 进度追踪</h2>
          <p style={{ flex: 1 }}>查看每日训练完成情况与能力评估数据。</p>
          <a href="/records" className="btn btn-secondary">查看记录</a>
        </div>
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <h2>🧪 视力测试</h2>
          <p style={{ flex: 1 }}>使用标准E字方向辨别与屏幕校准，获得 logMAR 与近似 Snellen。</p>
          <a href="/tests/vision" className="btn btn-secondary">开始测试</a>
        </div>
      </div>

      <div style={{ marginTop: 48, background: "#E6FFFA", padding: 24, borderRadius: 12, border: "1px solid #B2F5EA" }}>
        <h2 style={{ fontSize: "1.25rem", color: "#2C7A7B" }}>⚠️ 重要提示</h2>
        <ul style={{ color: "#285E61", paddingLeft: 20 }}>
          <li style={{ marginBottom: 8 }}>
            近视控制（低剂量阿托品、角膜塑形、散焦镜片/隐形）需医生处方与随访
          </li>
          <li style={{ marginBottom: 8 }}>本网站的训练不用于替代正规医疗；弱视训练建议在专业指导下进行</li>
          <li>20-20-20 休息有助舒适，但具体数值证据有限；合理休息更重要</li>
        </ul>
      </div>
    </section>
  );
}
