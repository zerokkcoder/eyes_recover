"use client";
import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

export interface ExerciseTimerProps {
  workSec: number;
  restSec: number;
  rounds: number;
  onFinish?: (totalSec: number) => void;
}

/**
 * 交替工作-休息的计时器组件
 * 控制训练节奏并在完成后回调总时长
 * @param props 传入工作秒数、休息秒数、轮次与完成回调
 */
export function ExerciseTimer(props: ExerciseTimerProps) {
  const { workSec, restSec, rounds, onFinish } = props;
  const { dict } = useLanguage();
  const t = dict.common.timer;
  
  const [phase, setPhase] = useState<"work" | "rest" | "idle">("idle");
  const [sec, setSec] = useState(0);
  const [round, setRound] = useState(0);
  const timer = useRef<number | null>(null);
  const total = workSec * rounds + restSec * (rounds - 1);

  useEffect(() => {
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  /**
   * 启动计时器并进入工作阶段
   */
  function start() {
    setPhase("work");
    setRound(1);
    setSec(workSec);
    if (timer.current) clearInterval(timer.current);
    timer.current = window.setInterval(tick, 1000);
  }

  /**
   * 每秒更新倒计时与阶段切换
   */
  function tick() {
    setSec((s) => {
      const ns = s - 1;
      if (ns > 0) return ns;
      // 阶段切换
      setPhase((p) => {
        if (p === "work") {
          // 工作结束，若还有休息则休息，否则判断是否结束
          if (restSec > 0) {
            setSec(restSec);
            return "rest";
          } else {
            // 没有休息阶段，直接轮次+1
            setRound((r) => {
              if (r >= rounds) {
                if (timer.current) clearInterval(timer.current);
                onFinish?.(total);
                return r;
              }
              setSec(workSec);
              return r + 1;
            });
            return "work";
          }
        } else if (p === "rest") {
          // 休息结束，进入下一轮或完成
          setRound((r) => {
            if (r >= rounds) {
              if (timer.current) clearInterval(timer.current);
              onFinish?.(total);
              return r;
            }
            setSec(workSec);
            return r + 1;
          });
          return "work";
        } else {
          return p;
        }
      });
      return 0;
    });
  }

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 8, padding: 16 }}>
      <div style={{ fontSize: 18 }}>
        {t.phase[phase]}
      </div>
      <div style={{ fontSize: 28, fontWeight: 700, marginTop: 4 }}>{sec}s</div>
      <div style={{ marginTop: 4 }}>{t.round}：{round}/{rounds}</div>
      <div style={{ marginTop: 4 }}>{t.total}：{Math.round(total / 60)} {dict.common.unit.min}</div>
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <button onClick={start}>{dict.common.actions.start}</button>
        <button
          onClick={() => {
            if (timer.current) clearInterval(timer.current);
            setPhase("idle");
            setSec(0);
            setRound(0);
          }}
        >
          {dict.common.actions.stop}
        </button>
      </div>
    </div>
  );
}
