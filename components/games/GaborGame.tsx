"use client";
import React, { useEffect, useRef, useState, useCallback } from "react";
import { useTextToSpeech } from "@/hooks/useTextToSpeech";
import { useLanguage } from "@/components/LanguageProvider";

interface GaborGameProps {
  onComplete: (result: { score: number; data: any }) => void;
}

export function GaborGame({ onComplete }: GaborGameProps) {
  const { speak, toggle, enabled } = useTextToSpeech();
  const { dict } = useLanguage();
  const t = dict.games.gabor;
  const common = dict.games.common;
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Game State
  const [isPlaying, setIsPlaying] = useState(false);
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0); // For 3-down 1-up
  const [targetOrientation, setTargetOrientation] = useState<"left" | "right">("left"); // -45 vs 45
  const [contrast, setContrast] = useState(1.0); // 0.0 to 1.0
  const [history, setHistory] = useState<{contrast: number, correct: boolean}[]>([]);
  
  const MAX_ROUNDS = 20;
  const SIZE = 300;

  // Draw Gabor Patch
  const drawGabor = useCallback((orientation: "left" | "right", currentContrast: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    
    // Clear
    ctx.fillStyle = "#808080"; // Mid-gray background
    ctx.fillRect(0, 0, width, height);

    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;
    
    // Gabor parameters
    const lambda = 40; // Wavelength (pixels per cycle)
    const sigma = 40; // Gaussian envelope standard deviation
    const angle = orientation === "left" ? -Math.PI / 4 : Math.PI / 4;
    const gamma = 1; // Aspect ratio
    
    const center = width / 2;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        // Centered coordinates
        const px = x - center;
        const py = y - center;

        // Rotation
        const x_prime = px * Math.cos(angle) + py * Math.sin(angle);
        const y_prime = -px * Math.sin(angle) + py * Math.cos(angle);

        // Gabor formula
        // L(x,y) = L_mean + L_mean * C * cos(2*pi*x'/lambda + phase) * exp(-(x'^2 + y'^2*gamma^2)/(2*sigma^2))
        
        const envelope = Math.exp(-(x_prime * x_prime + gamma * gamma * y_prime * y_prime) / (2 * sigma * sigma));
        const carrier = Math.cos(2 * Math.PI * x_prime / lambda);
        const intensity = 128 + 127 * currentContrast * carrier * envelope;

        const index = (y * width + x) * 4;
        data[index] = intensity;     // R
        data[index + 1] = intensity; // G
        data[index + 2] = intensity; // B
        data[index + 3] = 255;       // Alpha
      }
    }
    
    ctx.putImageData(imgData, 0, 0);
  }, []);

  // Finish Game logic extracted to be called with latest data
  const finishWithData = (finalHistory: {contrast: number, correct: boolean}[]) => {
    speak(t.tts.finish);
    // Calculate threshold from last 5 trials or fewer
    const recent = finalHistory.slice(-5);
    const avgContrast = recent.length > 0 
      ? recent.reduce((acc, h) => acc + h.contrast, 0) / recent.length 
      : 1.0;
      
    onComplete({
      score: Math.round((1 - avgContrast) * 100), // Higher score for lower contrast threshold
      data: {
        threshold: avgContrast,
        history: finalHistory
      }
    });
    setIsPlaying(false);
  };

  // Handle Input
  const handleChoice = (choice: "left" | "right") => {
    const correct = choice === targetOrientation;
    
    // Log history
    const newHistory = [...history, { contrast, correct }];
    setHistory(newHistory);
    
    // Check if game should end (current round is the last one being played)
    // round is 0-indexed. If round is 19 (MAX_ROUNDS-1), this was the last round.
    if (round + 1 >= MAX_ROUNDS) {
      finishWithData(newHistory);
      return;
    }

    let newContrast = contrast;
    let newStreak = streak;

    if (correct) {
      setScore(s => s + 10);
      newStreak++;
      speak(t.tts.correct);
      
      // Adaptive Staircase (3-down 1-up)
      // If correct 3 times in a row, decrease contrast (make harder)
      if (newStreak >= 3) {
        newContrast = Math.max(0.01, contrast * 0.7); // Reduce by 30%
        newStreak = 0;
      }
    } else {
      newStreak = 0;
      speak(t.tts.wrong);
      // If wrong, increase contrast (make easier) immediately
      newContrast = Math.min(1.0, contrast * 1.5); // Increase by 50%
    }

    setContrast(newContrast);
    setStreak(newStreak);
    
    // Randomize orientation for next round
    const nextOrientation = Math.random() > 0.5 ? "left" : "right";
    setTargetOrientation(nextOrientation);
    
    setRound(r => r + 1);
  };

  // Effect to trigger draw on round change
  useEffect(() => {
    if (isPlaying) {
      // Small delay to prevent instant visual change if needed, 
      // but for Gabor we usually want immediate or short blank
      // Let's just draw immediately for responsiveness
      drawGabor(targetOrientation, contrast);
    }
  }, [round, isPlaying, contrast, targetOrientation, drawGabor]);

  const startGame = () => {
    speak(t.tts.start);
    setIsPlaying(true);
    setRound(0);
    setScore(0);
    setHistory([]);
    setContrast(0.8); // Start with visible but not max
    setStreak(0);
    // Initial draw happens in useEffect via isPlaying change -> nextTrial logic needs to init first state?
    // Actually state is already set (round 0), so we just need to set initial orientation
    setTargetOrientation(Math.random() > 0.5 ? "left" : "right");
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

      {!isPlaying ? (
        <button className="btn btn-primary" onClick={startGame}>
          {common.start} ({MAX_ROUNDS}{dict.common.unit.times})
        </button>
      ) : (
        <div>
          <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", padding: "0 20px" }}>
             <span>{common.progress}: {round + 1} / {MAX_ROUNDS}</span>
             <span>{t.contrast}: {(contrast * 100).toFixed(1)}%</span>
          </div>

          <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
            <canvas 
              ref={canvasRef} 
              width={SIZE} 
              height={SIZE} 
              style={{ 
                borderRadius: "50%", 
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                border: "4px solid #fff" 
              }}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <button 
              className="btn btn-secondary" 
              style={{ height: 60, fontSize: "1.2rem" }}
              onClick={() => handleChoice("left")}
            >
              {t.left}
            </button>
            <button 
              className="btn btn-secondary" 
              style={{ height: 60, fontSize: "1.2rem" }}
              onClick={() => handleChoice("right")}
            >
              {t.right}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
