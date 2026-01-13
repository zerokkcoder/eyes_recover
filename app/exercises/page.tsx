export default function ExercisesPage() {
  return (
    <section>
      <div style={{ marginBottom: 32 }}>
        <h1>互动练习</h1>
        <p style={{ color: "var(--text-secondary)" }}>选择一种练习开始训练，并记录你的完成情况。</p>
      </div>
      <div className="grid-2">
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "2rem", marginBottom: 16 }}>🏔️</div>
          <h3>近-远聚焦</h3>
          <p style={{ color: "var(--text-secondary)", minHeight: 48 }}>通过切换远近焦点来放松睫状肌，缓解调节痉挛与数字眼疲劳。</p>
          <a href="/exercises/near-far" className="btn btn-primary" style={{ width: "100%", marginTop: "auto" }}>开始训练</a>
        </div>
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "2rem", marginBottom: 16 }}>👀</div>
          <h3>眼跳练习</h3>
          <p style={{ color: "var(--text-secondary)", minHeight: 48 }}>快速在不同目标间移动视线，提升扫视速度、准确性与阅读效率。</p>
          <a href="/exercises/saccades" className="btn btn-primary" style={{ width: "100%", marginTop: "auto" }}>开始训练</a>
        </div>
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "2rem", marginBottom: 16 }}>✏️</div>
          <h3>集合/辐辏训练</h3>
          <p style={{ color: "var(--text-secondary)", minHeight: 48 }}>针对集合不足 (CI) 的家庭强化训练，改善双眼协调能力。</p>
          <a href="/exercises/convergence" className="btn btn-primary" style={{ width: "100%", marginTop: "auto" }}>开始训练</a>
        </div>
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "2rem", marginBottom: 16 }}>🎯</div>
          <h3>弱视感知训练</h3>
          <p style={{ color: "var(--text-secondary)", minHeight: 48 }}>利用 Gabor 视标进行对比度与方向辨别训练，刺激视觉皮层发育，提升视敏度。</p>
          <a href="/exercises/perception" className="btn btn-primary" style={{ width: "100%", marginTop: "auto" }}>开始挑战</a>
        </div>
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "2rem", marginBottom: 16 }}>👓</div>
          <h3>二眼分视训练</h3>
          <p style={{ color: "var(--text-secondary)", minHeight: 48 }}>红青眼镜双眼分视，强化抗抑制与双眼融合。</p>
          <a href="/exercises/dichoptic" className="btn btn-primary" style={{ width: "100%", marginTop: "auto" }}>开始训练</a>
        </div>
      </div>
    </section>
  );
}
