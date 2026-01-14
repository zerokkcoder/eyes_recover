"use client";
import React from "react";
import { GaborGame } from "@/components/games/GaborGame";
import { saveRecord } from "@/lib/storage";
import { useLanguage } from "@/components/LanguageProvider";

export default function PerceptionPage() {
  const { dict } = useLanguage();
  const t = dict.exercisePages.perception;

  const handleComplete = (result: { score: number; data: any }) => {
    const thresholdStr = (result.data.threshold * 100).toFixed(1);
    saveRecord({
      id: `perception-${Date.now()}`,
      type: "perception",
      durationSec: result.data.history.length * 3, // Approx 3s per trial
      rpe: 5,
      note: t.note.replace("{val}", thresholdStr),
      date: new Date().toISOString(),
      data: result.data,
      sessionId: `session-${Date.now()}` // Treat as standalone session or part of one
    });
    
    // Can redirect or show summary
    alert(t.alert.replace("{score}", result.score.toString()).replace("{val}", thresholdStr));
    window.location.href = "/records";
  };

  return (
    <div className="container" style={{ maxWidth: 800, margin: "0 auto", padding: "20px" }}>
      <GaborGame onComplete={handleComplete} />
    </div>
  );
}
