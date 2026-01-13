"use client";
import React from "react";
import { GaborGame } from "@/components/games/GaborGame";
import { saveRecord } from "@/lib/storage";

export default function PerceptionPage() {
  const handleComplete = (result: { score: number; data: any }) => {
    saveRecord({
      id: `perception-${Date.now()}`,
      type: "perception",
      durationSec: result.data.history.length * 3, // Approx 3s per trial
      rpe: 5,
      note: `感知训练完成。最终对比度阈值: ${(result.data.threshold * 100).toFixed(1)}%`,
      date: new Date().toISOString(),
      data: result.data,
      sessionId: `session-${Date.now()}` // Treat as standalone session or part of one
    });
    
    // Can redirect or show summary
    alert(`训练完成！\n得分: ${result.score}\n对比度阈值: ${(result.data.threshold * 100).toFixed(1)}%`);
    window.location.href = "/records";
  };

  return (
    <div className="container" style={{ maxWidth: 800, margin: "0 auto", padding: "20px" }}>
      <GaborGame onComplete={handleComplete} />
    </div>
  );
}
