"use client";
import React, { useEffect, useState, useRef } from "react";
import { useTextToSpeech } from "@/hooks/useTextToSpeech";

interface NearFarGameProps {
  onComplete: (result: { score: number; data: any }) => void;
}

export function NearFarGame({ onComplete }: NearFarGameProps) {
  const { speak, toggle, enabled } = useTextToSpeech();
  const [phase, setPhase] = useState<"idle" | "near" | "far">("idle");
  const [timeLeft, setTimeLeft] = useState(0);
  const [round, setRound] = useState(0);
  const TOTAL_ROUNDS = 5;
  const PHASE_TIME = 5; // 5 seconds each
  
  // Audio guidance effect
  useEffect(() => {
    if (phase === "near") {
      if (round === 0) {
        speak("开始训练。请盯着屏幕上的字");
      } else {
        speak("请盯着屏幕");
      }
    } else if (phase === "far") {
      speak("请看向远方");
    } else if (phase === "idle" && round > 0) {
      speak("训练完成");
    }
  }, [phase, round, speak]);

  useEffect(() => {
    if (phase === "idle") return;

    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      // Switch phase
      if (phase === "near") {
        setPhase("far");
        setTimeLeft(PHASE_TIME);
      } else {
        // Far finished, next round
        if (round + 1 >= TOTAL_ROUNDS) {
          onComplete({ score: 100, data: { rounds: TOTAL_ROUNDS } });
          setPhase("idle");
        } else {
          setRound(r => r + 1);
          setPhase("near");
          setTimeLeft(PHASE_TIME);
        }
      }
    }
  }, [phase, timeLeft, round, onComplete]);

  const start = () => {
    setRound(0);
    setPhase("near");
    setTimeLeft(PHASE_TIME);
  };

  return (
    <div className="card" style={{ textAlign: "center", padding: 24, position: "relative" }}>
      <button 
        className="btn" 
        style={{ position: "absolute", top: 16, right: 16, padding: 8, background: "transparent", border: "none", fontSize: "1.2rem" }}
        onClick={toggle}
        title={enabled ? "关闭语音" : "开启语音"}
      >
        {enabled ? "🔊" : "🔇"}
      </button>
      <h2 style={{ color: "var(--primary-color)" }}>第二关：远近切换</h2>
      <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>
        目标：提升晶状体调节灵敏度。<br/>
        操作：跟随指令，在近处文字和远处目标（窗外/墙角）间快速切换焦点。
      </p>

      {phase === "idle" ? (
        <button className="btn btn-primary" onClick={start}>
          开始训练
        </button>
      ) : (
        <div style={{ padding: 40 }}>
          <div style={{ fontSize: "1.2rem", marginBottom: 20 }}>
            进度: {round + 1} / {TOTAL_ROUNDS}
          </div>
          
          <div 
            className="card"
            style={{ 
              height: "50vh", 
              minHeight: 300,
              maxHeight: 500,
              display: "flex", 
              flexDirection: "column",
              alignItems: "center", 
              justifyContent: "center",
              background: phase === "near" ? "var(--background-color)" : "#e0f7fa",
              transition: "all 0.5s ease"
            }}
          >
            {phase === "near" ? (
              <>
                <h1 style={{ fontSize: "clamp(3rem, 10vw, 4rem)", color: "var(--primary-color)", margin: 0 }}>近</h1>
                <p style={{ fontSize: "1.5rem" }}>盯着屏幕上的字</p>
                <div style={{ fontSize: "2rem", marginTop: 20, fontWeight: "bold" }}>{timeLeft}</div>
              </>
            ) : (
              <>
                <h1 style={{ fontSize: "clamp(2rem, 5vw, 2rem)", color: "#006064", margin: 0 }}>远 ➔</h1>
                <p style={{ fontSize: "1.5rem" }}>看向窗外或最远处</p>
                <div style={{ fontSize: "2rem", marginTop: 20, fontWeight: "bold" }}>{timeLeft}</div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
