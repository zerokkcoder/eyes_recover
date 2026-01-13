export default function HomePage() {
  return (
    <section>
      <h1>科学、循证的视功能训练</h1>
      <p>
        我们依据随机对照试验与系统综述，提供用于缓解数字眼疲劳、训练集合不足、支持弱视感知学习的交互练习与可执行计划。
      </p>
      <ul>
        <li>
          互动练习：近远聚焦、眼跳练习、集合/辐辏训练（CI 相关）
        </li>
        <li>训练计划：根据目标与时间自动生成每周任务</li>
        <li>训练记录：记录时长、主观强度与反馈，支持导入/导出</li>
      </ul>
      <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
        <a href="/exercises" style={{ border: "1px solid #333", padding: 8 }}>
          开始互动练习
        </a>
        <a href="/plan" style={{ border: "1px solid #333", padding: 8 }}>
          生成训练计划
        </a>
        <a href="/records" style={{ border: "1px solid #333", padding: 8 }}>
          查看训练记录
        </a>
      </div>
      <hr style={{ margin: "24px 0" }} />
      <h2>重要提示</h2>
      <ul>
        <li>
          近视控制（低剂量阿托品、角膜塑形、散焦镜片/隐形）需医生处方与随访
        </li>
        <li>本网站的训练不用于替代正规医疗；弱视训练建议在专业指导下进行</li>
        <li>20-20-20 休息有助舒适，但具体数值证据有限；合理休息更重要</li>
      </ul>
    </section>
  );
}
