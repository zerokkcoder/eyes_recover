"use client";
import React, { useEffect, useRef, useState } from "react";
import { useTextToSpeech } from "@/hooks/useTextToSpeech";

interface SaccadesGameProps {
  onComplete: (result: { score: number; data: any }) => void;
}

function randomPos(width: number, height: number) {
  const padding = 40;
  const x = Math.random() * (width - padding * 2) + padding;
  const y = Math.random() * (height - padding * 2) + padding;
  return { x, y };
}

export function SaccadesGame({ onComplete }: SaccadesGameProps) {
  const { speak, toggle, enabled } = useTextToSpeech();
  const boxRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [started, setStarted] = useState(false);
  const [count, setCount] = useState(0);
  const [startTime, setStartTime] = useState(0);
  const [history, setHistory] = useState<number[]>([]);
  const TARGET_COUNT = 10;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!started) return;
      if (e.code === "Space") {
        e.preventDefault();
        const now = performance.now();
        const reactionTime = now - startTime;
        
        const newHistory = [...history, reactionTime];
        setHistory(newHistory);
        
        if (count + 1 >= TARGET_COUNT) {
          // Finish
          speak("训练完成");
          const avg = newHistory.reduce((a, b) => a + b, 0) / newHistory.length;
          onComplete({
            score: Math.max(0, 100 - (avg - 300) / 10), // Simple score calc
            data: { avgRt: Math.round(avg), trials: TARGET_COUNT }
          });
          setStarted(false);
        } else {
          // Next target
          setCount(c => c + 1);
          if (boxRef.current) {
            setPos(randomPos(boxRef.current.clientWidth, boxRef.current.clientHeight));
            setStartTime(performance.now());
          }
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [started, count, startTime, history, onComplete, speak]);

  const startGame = () => {
    speak("开始训练，看到红点请按空格");
    setStarted(true);
    setCount(0);
    setHistory([]);
    if (boxRef.current) {
      setPos(randomPos(boxRef.current.clientWidth, boxRef.current.clientHeight));
      setStartTime(performance.now());
    }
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
      <h2 style={{ color: "var(--primary-color)" }}>第一关：极速眼跳</h2>
      <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>
        目标：快速捕捉出现的红点。<br/>
        操作：红点出现后，立即注视它并按下 <strong>空格键</strong>。共 {TARGET_COUNT} 次。
      </p>

      {!started ? (
        <button className="btn btn-primary" onClick={startGame}>
          开始挑战
        </button>
      ) : (
        <div style={{ marginBottom: 16, fontWeight: "bold" }}>
          进度: {count} / {TARGET_COUNT}
        </div>
      )}

      <div
        ref={boxRef}
        style={{
          marginTop: 24,
          height: "50vh",
          minHeight: 300,
          maxHeight: 500,
          position: "relative",
          background: "var(--background-color)",
          borderRadius: "var(--radius-md)",
          overflow: "hidden",
          border: "2px solid var(--border-color)",
          cursor: started ? "none" : "default"
        }}
      >
        {started && pos && (
          <div
            style={{
              position: "absolute",
              left: pos.x - 15,
              top: pos.y - 15,
              width: 30,
              height: 30,
              borderRadius: "50%",
              background: "var(--primary-color)",
              boxShadow: "0 0 10px rgba(74, 143, 104, 0.5)",
              transition: "transform 0.1s"
            }}
          />
        )}
      </div>
    </div>
  );
}
