"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { SaccadesGame } from "@/components/games/SaccadesGame";
import { NearFarGame } from "@/components/games/NearFarGame";
import { ConvergenceGame } from "@/components/games/ConvergenceGame";
import { GaborGame } from "@/components/games/GaborGame";
import { DichopticGame } from "@/components/games/DichopticGame";
import { saveRecord } from "@/lib/storage";

const LEVELS = [
  { id: "saccades", title: "极速眼跳", Component: SaccadesGame },
  { id: "near-far", title: "远近切换", Component: NearFarGame },
  { id: "convergence", title: "集合追踪", Component: ConvergenceGame },
  { id: "perception", title: "弱视感知", Component: GaborGame },
  { id: "dichoptic", title: "二眼分视", Component: DichopticGame },
];

export default function TrainingSessionPage() {
  const router = useRouter();
  const [levelIndex, setLevelIndex] = useState(0);
  const [results, setResults] = useState<any[]>([]);
  const [sessionId] = useState(`session-${Date.now()}`);
  const [finished, setFinished] = useState(false);

  const handleLevelComplete = (result: { score: number; data: any }) => {
    const currentLevel = LEVELS[levelIndex];
    
    // Save individual record
    const record = {
      id: `${currentLevel.id}-${Date.now()}`,
      type: currentLevel.id,
      durationSec: result.data.duration || result.data.trials * 2 || 60, // Estimate if missing
      rpe: 3,
      note: `${currentLevel.title} 完成`,
      date: new Date().toISOString(),
      data: result.data,
      sessionId
    };
    saveRecord(record);

    const newResults = [...results, { ...result, level: currentLevel }];
    setResults(newResults);

    if (levelIndex + 1 < LEVELS.length) {
      setLevelIndex(l => l + 1);
    } else {
      // All done
      setFinished(true);
      // Save summary record
      saveRecord({
        id: sessionId,
        type: "session-summary",
        durationSec: newResults.reduce((acc, r) => acc + (r.data.duration || 60), 0),
        rpe: 3,
        note: "完成每日全套训练",
        date: new Date().toISOString(),
        data: {
          levels: newResults.map(r => r.level.id),
          totalScore: newResults.reduce((acc, r) => acc + r.score, 0)
        }
      });
    }
  };

  if (finished) {
    return (
      <div className="card" style={{ maxWidth: 600, margin: "40px auto", textAlign: "center", padding: 40 }}>
        <h1 style={{ color: "var(--primary-color)", marginBottom: 20 }}>🎉 训练完成！</h1>
        <p style={{ fontSize: "1.2rem", color: "var(--text-secondary)" }}>
          你已经完成了今日的全套视力恢复训练。坚持就是胜利！
        </p>
        
        <div style={{ margin: "40px 0", display: "grid", gap: 16 }}>
          {results.map((r, i) => (
            <div key={i} style={{ background: "var(--background-color)", padding: 16, borderRadius: 8, display: "flex", justifyContent: "space-between" }}>
              <strong>{r.level.title}</strong>
              <span style={{ color: "var(--primary-color)", fontWeight: "bold" }}>完成 ✅</span>
            </div>
          ))}
        </div>

        <button className="btn btn-primary" onClick={() => router.push("/records")}>
          查看记录
        </button>
      </div>
    );
  }

  const CurrentLevelComponent = LEVELS[levelIndex].Component;

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "20px 0" }}>
      <header style={{ marginBottom: 24, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h1 style={{ margin: 0, fontSize: "1.5rem" }}>每日训练</h1>
        <div style={{ background: "#e0e0e0", padding: "4px 12px", borderRadius: 20, fontSize: "0.9rem" }}>
          关卡 {levelIndex + 1} / {LEVELS.length}
        </div>
      </header>

      <CurrentLevelComponent onComplete={handleLevelComplete} />
    </div>
  );
}
