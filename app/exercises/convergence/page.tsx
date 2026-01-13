"use client";
import React, { useEffect, useRef, useState } from "react";
import { saveRecord } from "@/lib/storage";

/**
 * 记录集合训练完成情况
 * @param durationSec 训练时长（秒）
 * @param rpe 主观强度评分 1-5
 * @param extraData 额外数据
 */
function logConvergence(durationSec: number, rpe: number, extraData?: any) {
  saveRecord({
    id: `convergence-${Date.now()}`,
    type: "convergence",
    durationSec,
    rpe,
    note: extraData?.type === "assessment" ? "集合近点评估 (NPC)" : "集合训练（屏幕模拟）",
    date: new Date().toISOString(),
    data: extraData,
  });
}

export default function ConvergencePage() {
  const [activeTab, setActiveTab] = useState<"training" | "assessment">("training");

  return (
    <section>
      <h1>集合/调节训练 (CI Management)</h1>
      <div style={{ display: "flex", gap: 16, marginBottom: 16, borderBottom: "1px solid #ddd" }}>
        <button
          onClick={() => setActiveTab("training")}
          style={{
            padding: "8px 16px",
            border: "none",
            background: "none",
            borderBottom: activeTab === "training" ? "2px solid #0070f3" : "none",
            fontWeight: activeTab === "training" ? "bold" : "normal",
            cursor: "pointer",
          }}
        >
          模拟训练
        </button>
        <button
          onClick={() => setActiveTab("assessment")}
          style={{
            padding: "8px 16px",
            border: "none",
            background: "none",
            borderBottom: activeTab === "assessment" ? "2px solid #0070f3" : "none",
            fontWeight: activeTab === "assessment" ? "bold" : "normal",
            cursor: "pointer",
          }}
        >
          量化评估 (NPC)
        </button>
      </div>

      {activeTab === "training" ? <TrainingView /> : <AssessmentView />}
    </section>
  );
}

function TrainingView() {
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [speedLevel, setSpeedLevel] = useState(1); // 1: Slow, 2: Medium, 3: Fast
  const startTs = useRef<number | null>(null);

  useEffect(() => {
    let raf: number;
    function step(ts: number) {
      if (!running) return;
      if (!startTs.current) startTs.current = ts;
      const t = ts - startTs.current;
      const cycle = 5000 / speedLevel; // Speed adjustment
      const p = (t % cycle) / cycle; // 0..1
      setProgress(p);
      raf = requestAnimationFrame(step);
    }
    if (running) {
      raf = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(raf);
  }, [running, speedLevel]);

  // Visual cues: Size change + Vertical movement (simulating Pencil Push-up tracking)
  // To better simulate "Looming", we can make the dot grow significantly and move slightly down (convergence often involves looking down).
  const sizeBase = 20;
  const sizeVar = 40;
  // p goes 0..1. 0 is far, 0.5 is near, 1 is far? Or sawtooth?
  // Let's use sine wave for smooth back and forth.
  const sinP = (Math.sin(progress * Math.PI * 2) + 1) / 2; // 0..1
  // When sinP is 1 (Near), size is max. When 0 (Far), size is min.
  const dotSize = sizeBase + sinP * sizeVar;
  
  // Vertical position: Maybe move down as it gets closer (natural convergence).
  // Far (top), Near (bottom/center).
  // Let's keep it simple: Center to Down? Or just stationary center with size change?
  // User feedback suggests "Virtual Pencil" moves. Let's keep vertical movement but sync with size.
  // Far (Top, Small) -> Near (Center/Bottom, Large).
  const translateY = (1 - sinP) * -100 + sinP * 50; // Map 0..1 to -100..50

  return (
    <div>
      <p>
        <strong>训练指南：</strong> 请保持头部不动，双眼紧盯红点。当红点变大（靠近）时，尽力保持其清晰与单一；当红点变小（远离）时，放松眼睛。配合呼吸节奏。
      </p>
      
      <div style={{ marginBottom: 24, display: "flex", gap: 12, alignItems: "center" }}>
        <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
          速度等级: 
          <select 
            value={speedLevel} 
            onChange={(e) => setSpeedLevel(Number(e.target.value))}
            disabled={running}
            style={{ marginLeft: 0 }}
          >
            <option value={1}>慢速 (5s/周期)</option>
            <option value={2}>中速 (2.5s/周期)</option>
            <option value={3}>快速 (1.6s/周期)</option>
          </select>
        </label>
        
        {!running ? (
          <button className="btn btn-primary" onClick={() => { setRunning(true); startTs.current = null; }}>
            开始训练
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={() => {
            setRunning(false);
            logConvergence(60, 3, { speedLevel }); // Default 60s for demo, ideally track real duration
            alert("训练结束，已记录！");
          }}>
            结束并记录
          </button>
        )}
      </div>

      <div
        style={{
          border: "1px solid var(--border-color)",
          height: 400,
          position: "relative",
          borderRadius: 8,
          overflow: "hidden",
          background: "#f9f9f9",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)"
        }}
      >
        {/* Reference line */}
        <div
          style={{
            width: 2,
            height: "100%",
            background: "linear-gradient(to bottom, #ddd, #999, #ddd)",
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        />
        
        {/* Target */}
        <div
          style={{
            width: dotSize,
            height: dotSize,
            borderRadius: "50%",
            background: "radial-gradient(circle at 30% 30%, #ff5252, #b71c1c)",
            position: "absolute",
            boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            transform: `translateY(${translateY}px)`,
          }}
        >
          {/* Inner fixation letter for accommodation */}
          <div style={{ 
            width: "100%", height: "100%", 
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "white", fontSize: dotSize * 0.6, fontWeight: "bold"
          }}>
            E
          </div>
        </div>
      </div>
      <p style={{ fontSize: 12, color: "#666", marginTop: 8 }}>
        * 屏幕模拟仅提供视觉引导，建议结合实物（如笔尖）进行训练效果更佳。
      </p>
    </div>
  );
}

function AssessmentView() {
  const [breakPoint, setBreakPoint] = useState<string>("");
  const [recoveryPoint, setRecoveryPoint] = useState<string>("");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!breakPoint || !recoveryPoint) {
      alert("请输入完整的数值");
      return;
    }
    logConvergence(0, 0, {
      type: "assessment",
      breakPoint: Number(breakPoint),
      recoveryPoint: Number(recoveryPoint),
    });
    setSaved(true);
  };

  if (saved) {
    return (
      <div style={{ padding: 20, textAlign: "center" }}>
        <h3>✅ 评估数据已保存</h3>
        <p>破裂点: {breakPoint} cm</p>
        <p>恢复点: {recoveryPoint} cm</p>
        <button onClick={() => { setSaved(false); setBreakPoint(""); setRecoveryPoint(""); }}>
          再次评估
        </button>
      </div>
    );
  }

  return (
    <div>
      <h3>集合近点 (NPC) 测量</h3>
      <div style={{ background: "#e3f2fd", padding: 12, borderRadius: 8, marginBottom: 16 }}>
        <p style={{ margin: 0 }}>
          <strong>操作步骤：</strong><br/>
          1. 手持一支笔，置于鼻梁前方约 40cm 处。<br/>
          2. 缓慢将笔移向鼻尖，保持注视笔尖。<br/>
          3. 当笔尖**变模糊或分裂成两个**时，停止移动，测量笔尖到鼻梁的距离（破裂点）。<br/>
          4. 将笔缓慢移远，直到笔尖**重新合二为一**，测量此时距离（恢复点）。
        </p>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={{ display: "block", marginBottom: 8 }}>
          破裂点 (Break Point) - cm:
          <input
            type="number"
            value={breakPoint}
            onChange={(e) => setBreakPoint(e.target.value)}
            style={{ marginLeft: 8, padding: 4, width: 80 }}
            placeholder="例如: 5"
          />
        </label>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={{ display: "block", marginBottom: 8 }}>
          恢复点 (Recovery Point) - cm:
          <input
            type="number"
            value={recoveryPoint}
            onChange={(e) => setRecoveryPoint(e.target.value)}
            style={{ marginLeft: 8, padding: 4, width: 80 }}
            placeholder="例如: 8"
          />
        </label>
      </div>

      <button className="btn btn-primary" onClick={handleSave}>
        保存记录
      </button>

      <div style={{ marginTop: 24, fontSize: "0.9rem", color: "var(--text-secondary)", background: "var(--background-color)", padding: 16, borderRadius: 8 }}>
        <p style={{ margin: "0 0 8px 0", fontWeight: 500 }}>参考标准：</p>
        <ul style={{ margin: 0, paddingLeft: 20 }}>
          <li>正常值：破裂点 &lt; 6cm，恢复点 &lt; 10cm。</li>
          <li>若破裂点 &gt; 10cm，可能存在集合不足 (CI) 风险。</li>
        </ul>
      </div>
    </div>
  );
}
