"use client";
import React, { useEffect, useRef, useState } from "react";
import { useTextToSpeech } from "@/hooks/useTextToSpeech";
import { useLanguage } from "@/components/LanguageProvider";

interface ConvergenceGameProps {
  onComplete: (result: { score: number; data: any }) => void;
}

export function ConvergenceGame({ onComplete }: ConvergenceGameProps) {
  const { speak, toggle, enabled } = useTextToSpeech();
  const { dict } = useLanguage();
  const t = dict.games.convergence;
  const common = dict.games.common;
  
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const startTs = useRef<number | null>(null);
  const DURATION = 30; // 30 seconds run

  useEffect(() => {
    let raf: number;
    function step(ts: number) {
      if (!running) return;
      if (!startTs.current) startTs.current = ts;
      const t = ts - startTs.current;
      
      if (t > DURATION * 1000) {
        speak(dict.games.convergence.tts.finish);
        setRunning(false);
        onComplete({ score: 100, data: { duration: DURATION } });
        return;
      }

      const cycle = 5000; 
      const p = (t % cycle) / cycle; 
      setProgress(p);
      raf = requestAnimationFrame(step);
    }
    if (running) {
      raf = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(raf);
  }, [running, onComplete, speak, dict, DURATION]);

  const sinP = (Math.sin(progress * Math.PI * 2) + 1) / 2;
  const sizeBase = 20;
  const sizeVar = 60;
  const dotSize = sizeBase + sinP * sizeVar;
  const translateY = (1 - sinP) * -100 + sinP * 50;

  return (
    <div className="card" style={{ textAlign: "center", padding: 24, position: "relative" }}>
      <button 
        className="btn" 
        style={{ position: "absolute", top: 16, right: 16, padding: 8, background: "transparent", border: "none", fontSize: "1.2rem" }}
        onClick={toggle}
        title={enabled ? common.mute : common.unmute}
      >
        {enabled ? "🔊" : "🔇"}
      </button>
      <h2 style={{ color: "var(--primary-color)" }}>{t.title}</h2>
      <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>
        {t.goal}<br/>
        {t.instruction}
      </p>

      {!running ? (
        <button className="btn btn-primary" onClick={() => { 
          speak(t.tts.start);
          setRunning(true); 
          startTs.current = null; 
        }}>
          {common.start} ({DURATION}{dict.common.unit.sec})
        </button>
      ) : (
        <div style={{ position: "relative", height: "50vh", minHeight: 300, maxHeight: 500, background: "#f9f9f9", borderRadius: 8, overflow: "hidden", border: "1px solid #ddd" }}>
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
          <div
            style={{
              width: dotSize,
              height: dotSize,
              borderRadius: "50%",
              background: "radial-gradient(circle at 30% 30%, #ff5252, #b71c1c)",
              position: "absolute",
              left: "calc(50% - " + dotSize / 2 + "px)",
              top: "calc(50% - " + dotSize / 2 + "px)",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
              transform: `translateY(${translateY}px)`,
            }}
          >
             <div style={{ 
              width: "100%", height: "100%", 
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "white", fontSize: dotSize * 0.6, fontWeight: "bold"
            }}>
              E
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
