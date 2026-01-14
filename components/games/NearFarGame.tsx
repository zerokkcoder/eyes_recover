"use client";
import React, { useEffect, useState, useRef } from "react";
import { useTextToSpeech } from "@/hooks/useTextToSpeech";
import { useLanguage } from "@/components/LanguageProvider";

interface NearFarGameProps {
  onComplete: (result: { score: number; data: any }) => void;
}

export function NearFarGame({ onComplete }: NearFarGameProps) {
  const { speak, toggle, enabled } = useTextToSpeech();
  const { dict } = useLanguage();
  const t = dict.games.nearFar;
  const common = dict.games.common;
  
  const [phase, setPhase] = useState<"idle" | "near" | "far">("idle");
  const [timeLeft, setTimeLeft] = useState(0);
  const [round, setRound] = useState(0);
  const TOTAL_ROUNDS = 5;
  const PHASE_TIME = 5; // 5 seconds each
  
  // Audio guidance effect
  useEffect(() => {
    if (phase === "near") {
      if (round === 0) {
        speak(t.tts.start);
      } else {
        speak(t.tts.lookNear);
      }
    } else if (phase === "far") {
      speak(t.tts.lookFar);
    } else if (phase === "idle" && round > 0) {
      speak(t.tts.finish);
    }
  }, [phase, round, speak, t]);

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
        title={enabled ? common.mute : common.unmute}
      >
        {enabled ? "🔊" : "🔇"}
      </button>
      <h2 style={{ color: "var(--primary-color)" }}>{t.title}</h2>
      <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>
        {t.goal}<br/>
        {t.instruction}
      </p>

      {phase === "idle" ? (
        <button className="btn btn-primary" onClick={start}>
          {common.start}
        </button>
      ) : (
        <div style={{ padding: 40 }}>
          <div style={{ fontSize: "1.2rem", marginBottom: 20 }}>
            {common.progress}: {round + 1} / {TOTAL_ROUNDS}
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
                <h1 style={{ fontSize: "clamp(3rem, 10vw, 4rem)", color: "var(--primary-color)", margin: 0 }}>{t.near}</h1>
                <p style={{ fontSize: "1.5rem" }}>{t.lookNear}</p>
                <div style={{ fontSize: "2rem", marginTop: 20, fontWeight: "bold" }}>{timeLeft}</div>
              </>
            ) : (
              <>
                <h1 style={{ fontSize: "clamp(2rem, 5vw, 2rem)", color: "#006064", margin: 0 }}>{t.far} ➔</h1>
                <p style={{ fontSize: "1.5rem" }}>{t.lookFar}</p>
                <div style={{ fontSize: "2rem", marginTop: 20, fontWeight: "bold" }}>{timeLeft}</div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
