"use client";
import React, { useEffect, useRef, useState, useCallback } from "react";
import { useTextToSpeech } from "@/hooks/useTextToSpeech";
import { useLanguage } from "@/components/LanguageProvider";

interface DichopticGameProps {
  onComplete: (result: { score: number; data: any }) => void;
}

interface Ball {
  x: number;
  y: number;
  radius: number;
  color: "red" | "cyan";
  speed: number;
  id: number;
}

export function DichopticGame({ onComplete }: DichopticGameProps) {
  const { speak, toggle, enabled } = useTextToSpeech();
  const { dict } = useLanguage();
  const t = dict.games.dichoptic;
  const common = dict.games.common;

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Game State
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60); // 60 seconds
  const [paddleX, setPaddleX] = useState(0);

  // Refs for loop
  const requestRef = useRef<number>();
  const ballsRef = useRef<Ball[]>([]);
  const scoreRef = useRef(0);
  const lastSpawnRef = useRef(0);
  const startTimeRef = useRef(0);
  const paddleXRef = useRef(0);

  const PADDLE_WIDTH = 100;
  const PADDLE_HEIGHT = 15;
  const BALL_RADIUS = 15;
  const SPAWN_RATE = 1000; // ms
  
  /**
   * 结束游戏并上报结果
   */
  const finishGame = useCallback(() => {
    setIsPlaying(false);
    speak(t.tts.finish);
    if (requestRef.current) cancelAnimationFrame(requestRef.current);
    
    onComplete({
      score: scoreRef.current,
      data: {
        score: scoreRef.current,
        duration: 60
      }
    });
  }, [onComplete, speak, t]);
  
  /**
   * 主动画循环：更新状态、生成/绘制小球、结算
   */
  const animate = useCallback((time: number) => {
    if (!startTimeRef.current) startTimeRef.current = time;
    const elapsed = time - startTimeRef.current;
    
    // Check time limit
    if (elapsed > 60000) {
      finishGame();
      return;
    }

    // Update Time Display
    setTimeLeft(Math.ceil((60000 - elapsed) / 1000));

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const width = canvas.width;
    const height = canvas.height;

    // Clear with White background (crucial for anaglyph)
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, width, height);

    // Spawn Balls
    if (time - lastSpawnRef.current > SPAWN_RATE) {
      const isRed = Math.random() > 0.5;
      ballsRef.current.push({
        id: Math.random(),
        x: Math.random() * (width - BALL_RADIUS * 2) + BALL_RADIUS,
        y: -BALL_RADIUS,
        radius: BALL_RADIUS,
        color: isRed ? "red" : "cyan",
        speed: 2 + Math.random() * 2 // Speed 2-4
      });
      lastSpawnRef.current = time;
    }

    // Update & Draw Balls
    ballsRef.current.forEach((ball, index) => {
      ball.y += ball.speed;

      // Draw
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
      // Red Object -> Visible to Cyan Filter (Right Eye) -> appears dark
      // Cyan Object -> Visible to Red Filter (Left Eye) -> appears dark
      // Color logic:
      // Red object: #FF0000 (Pure Red)
      // Cyan object: #00FFFF (Pure Cyan)
      ctx.fillStyle = ball.color === "red" ? "#FF0000" : "#00FFFF";
      ctx.fill();
      ctx.closePath();

      // Collision Detection with Paddle
      // Paddle is at bottom
      const paddleY = height - PADDLE_HEIGHT - 10;
      if (
        ball.y + ball.radius >= paddleY &&
        ball.y - ball.radius <= paddleY + PADDLE_HEIGHT &&
        ball.x >= paddleXRef.current &&
        ball.x <= paddleXRef.current + PADDLE_WIDTH
      ) {
        // Caught!
        scoreRef.current += 10;
        setScore(scoreRef.current);
        ballsRef.current.splice(index, 1);
        speak(t.tts.catch); // Short sound effect via TTS or use Audio API? TTS is simple
      } else if (ball.y > height) {
        // Missed
        ballsRef.current.splice(index, 1);
      }
    });

    // Draw Paddle (Black - Visible to both eyes)
    ctx.fillStyle = "#000000";
    const paddleY = height - PADDLE_HEIGHT - 10;
    ctx.fillRect(paddleXRef.current, paddleY, PADDLE_WIDTH, PADDLE_HEIGHT);

    requestRef.current = requestAnimationFrame(animate);
  }, [speak, finishGame, t]);

  const startGame = () => {
    speak(t.tts.start);
    setIsPlaying(true);
    setScore(0);
    scoreRef.current = 0;
    ballsRef.current = [];
    startTimeRef.current = 0;
    lastSpawnRef.current = 0;
    requestRef.current = requestAnimationFrame(animate);
  };

  // Mouse/Touch Move Handler
  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    let clientX;
    
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = (e as React.MouseEvent).clientX;
    }

    const relativeX = clientX - rect.left;
    // Center paddle on mouse
    const newX = Math.max(0, Math.min(canvasRef.current.width - PADDLE_WIDTH, relativeX - PADDLE_WIDTH / 2));
    setPaddleX(newX);
    paddleXRef.current = newX;
  };

  useEffect(() => {
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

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
        <span dangerouslySetInnerHTML={{ __html: t.instruction }} />
      </p>

      {!isPlaying ? (
        <button className="btn btn-primary" onClick={startGame}>
          {common.start} (60s)
        </button>
      ) : (
        <div ref={containerRef} onMouseMove={handleMove} onTouchMove={handleMove} style={{ touchAction: "none" }}>
          <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", padding: "0 20px" }}>
             <span>{common.time}: {timeLeft}s</span>
             <span>{common.score}: {score}</span>
          </div>

          <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
            <canvas 
              ref={canvasRef} 
              width={350} 
              height={500} 
              style={{ 
                border: "2px solid #ddd",
                background: "#fff",
                cursor: "none",
                maxWidth: "100%"
              }}
            />
          </div>
          <p style={{ fontSize: "0.9rem", color: "#666" }}>{t.hint}</p>
        </div>
      )}
    </div>
  );
}
