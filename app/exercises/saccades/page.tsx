"use client";
import React, { useEffect, useRef, useState } from "react";
import { saveRecord } from "@/lib/storage";
import { useLanguage } from "@/components/LanguageProvider";

/**
 * 生成随机位置坐标（相对容器）
 * @param width 容器宽度
 * @param height 容器高度
 * @returns 随机点坐标
 */
function randomPos(width: number, height: number) {
  const padding = 20;
  const x = Math.random() * (width - padding * 2) + padding;
  const y = Math.random() * (height - padding * 2) + padding;
  return { x, y };
}

  /**
   * 记录眼跳练习完成情况
   * @param trials 次数
   * @param avgRt 平均反应时（毫秒）
   */
  // function logSaccades moved inside component to access dict

export default function SaccadesPage() {
  const { dict } = useLanguage();
  const t = dict.exercisePages.saccades;
  const common = dict.common;
  const boxRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [started, setStarted] = useState(false);
  const [history, setHistory] = useState<number[]>([]);
  const [trials, setTrials] = useState(0);

  function logSaccades(trials: number, avgRt: number) {
    saveRecord({
      id: `saccades-${Date.now()}`,
      type: "saccades",
      durationSec: trials * (avgRt / 1000), // rough estimate
      rpe: 3,
      note: t.note.replace("{n}", trials.toString()).replace("{ms}", Math.round(avgRt).toString()),
      date: new Date().toISOString(),
      data: { trials, avgRt },
    });
  }

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!started) return;
      if (e.code === "Space") {
        e.preventDefault(); // Prevent scrolling
        setHistory((h) => [...h, performance.now()]);
        // 触发下一次
        if (boxRef.current) {
          const { clientWidth, clientHeight } = boxRef.current;
          setPos(randomPos(clientWidth, clientHeight));
          setTrials((t) => t + 1);
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [started]);

  /**
   * 计算平均反应时
   * @param timestamps 空格按下时间戳序列
   */
  function averageRt(timestamps: number[]) {
    if (timestamps.length < 2) return 0;
    const diffs = [];
    for (let i = 1; i < timestamps.length; i++) {
      diffs.push(timestamps[i] - timestamps[i - 1]);
    }
    return diffs.reduce((a, b) => a + b, 0) / diffs.length;
  }

  return (
    <section>
      <h1>{t.title}</h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>
        {t.desc}
      </p>
      <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        <button
          className="btn btn-primary"
          disabled={started}
          onClick={() => {
            setStarted(true);
            setHistory([performance.now()]);
            if (boxRef.current) {
              const { clientWidth, clientHeight } = boxRef.current;
              setPos(randomPos(clientWidth, clientHeight));
            }
          }}
        >
          {common.actions.start}
        </button>
        <button
          className="btn btn-secondary"
          disabled={!started}
          onClick={() => {
            const avg = averageRt(history);
            logSaccades(trials, avg);
            setStarted(false);
            setPos(null);
            setTrials(0);
            setHistory([]);
          }}
        >
          {common.actions.complete}
        </button>
      </div>
      <div
        ref={boxRef}
        className="card"
        style={{
          height: 400,
          position: "relative",
          padding: 0, // Reset padding for absolute positioning area
          overflow: "hidden",
          background: "var(--background-color)",
          boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)"
        }}
      >
        {pos && (
          <div
            style={{
              position: "absolute",
              left: pos.x - 10,
              top: pos.y - 10,
              width: 20,
              height: 20,
              borderRadius: "50%",
              background: "var(--primary-color)",
              boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
            }}
          />
        )}
      </div>
      <p style={{ marginTop: 24, fontSize: "0.9rem", color: "var(--text-secondary)", background: "var(--background-color)", padding: 12, borderRadius: 6 }}>
        <strong>{dict.home.warning.title}</strong>: {dict.exercisePages.nearFar.warning}
      </p>
    </section>
  );
}
