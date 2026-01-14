"use client";
import React, { useEffect, useRef, useState } from "react";
import { saveRecord } from "@/lib/storage";
import { useLanguage } from "@/components/LanguageProvider";

export default function ConvergencePage() {
  const { dict } = useLanguage();
  const t = dict.exercisePages.convergence;
  const [activeTab, setActiveTab] = useState<"training" | "assessment">("training");

  return (
    <section>
      <h1>{t.title}</h1>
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
          {t.tabs.training}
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
          {t.tabs.assessment}
        </button>
      </div>

      {activeTab === "training" ? <TrainingView /> : <AssessmentView />}
    </section>
  );
}

function TrainingView() {
  const { dict } = useLanguage();
  const t = dict.exercisePages.convergence;
  const common = dict.common;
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
        <strong>{t.guide}</strong>
      </p>
      
      <div style={{ marginBottom: 24, display: "flex", gap: 12, alignItems: "center" }}>
        <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {t.speed.label}: 
          <select 
            value={speedLevel} 
            onChange={(e) => setSpeedLevel(Number(e.target.value))}
            disabled={running}
            style={{ marginLeft: 0 }}
          >
            <option value={1}>{t.speed.slow}</option>
            <option value={2}>{t.speed.medium}</option>
            <option value={3}>{t.speed.fast}</option>
          </select>
        </label>
        
        {!running ? (
          <button className="btn btn-primary" onClick={() => { setRunning(true); startTs.current = null; }}>
            {t.actions.start}
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={() => {
            setRunning(false);
            // logConvergence(60, 3, { speedLevel }); // Default 60s for demo, ideally track real duration
             saveRecord({
                id: `convergence-${Date.now()}`,
                type: "convergence",
                durationSec: 60,
                rpe: 3,
                note: t.note.training,
                date: new Date().toISOString(),
                data: { speedLevel },
              });
            alert(common.actions.complete + "!");
          }}>
            {t.actions.finish}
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
        {t.disclaimer}
      </p>
    </div>
  );
}

function AssessmentView() {
  const { dict } = useLanguage();
  const t = dict.exercisePages.convergence;
  const common = dict.common;
  const [breakPoint, setBreakPoint] = useState<string>("");
  const [recoveryPoint, setRecoveryPoint] = useState<string>("");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!breakPoint || !recoveryPoint) {
      alert(t.assessment.error);
      return;
    }
    saveRecord({
        id: `convergence-${Date.now()}`,
        type: "convergence",
        durationSec: 0,
        rpe: 0,
        note: t.note.assessment,
        date: new Date().toISOString(),
        data: {
          type: "assessment",
          breakPoint: Number(breakPoint),
          recoveryPoint: Number(recoveryPoint),
        },
      });
    setSaved(true);
  };

  if (saved) {
    return (
      <div style={{ padding: 20, textAlign: "center" }}>
        <h3>✅ {t.assessment.saved}</h3>
        <p>{t.assessment.breakPoint}: {breakPoint}</p>
        <p>{t.assessment.recoveryPoint}: {recoveryPoint}</p>
        <button onClick={() => { setSaved(false); setBreakPoint(""); setRecoveryPoint(""); }}>
          {t.actions.again}
        </button>
      </div>
    );
  }

  return (
    <div>
      <h3>{t.assessment.title}</h3>
      <div style={{ background: "#e3f2fd", padding: 12, borderRadius: 8, marginBottom: 16 }}>
        <p style={{ margin: 0 }}>
          <strong>{t.assessment.stepTitle}</strong><br/>
          {t.assessment.step1}<br/>
          {t.assessment.step2}<br/>
          {t.assessment.step3}<br/>
          {t.assessment.step4}
        </p>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={{ display: "block", marginBottom: 8 }}>
          {t.assessment.breakPoint}:
          <input
            type="number"
            value={breakPoint}
            onChange={(e) => setBreakPoint(e.target.value)}
            style={{ marginLeft: 8, padding: 4, width: 80 }}
            placeholder={t.assessment.placeholder}
          />
        </label>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={{ display: "block", marginBottom: 8 }}>
          {t.assessment.recoveryPoint}:
          <input
            type="number"
            value={recoveryPoint}
            onChange={(e) => setRecoveryPoint(e.target.value)}
            style={{ marginLeft: 8, padding: 4, width: 80 }}
            placeholder={t.assessment.placeholder}
          />
        </label>
      </div>

      <button className="btn btn-primary" onClick={handleSave}>
        {t.actions.save}
      </button>

      <div style={{ marginTop: 24, fontSize: "0.9rem", color: "var(--text-secondary)", background: "var(--background-color)", padding: 16, borderRadius: 8 }}>
        <p style={{ margin: "0 0 8px 0", fontWeight: 500 }}>{t.assessment.standards.title}</p>
        <ul style={{ margin: 0, paddingLeft: 20 }}>
          <li>{t.assessment.standards.normal}</li>
          <li>{t.assessment.standards.risk}</li>
        </ul>
      </div>
    </div>
  );
}
