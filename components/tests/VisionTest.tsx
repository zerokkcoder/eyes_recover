"use client";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTextToSpeech } from "@/hooks/useTextToSpeech";
import { useLanguage } from "@/components/LanguageProvider";

type Orientation = "up" | "down" | "left" | "right";

interface VisionTestProps {
  onComplete: (result: { score: number; data: any }) => void;
}

// 生成画布上“E字”路径（以中心为原点，旋转不裁剪）
function drawE(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number, orientation: Orientation, color = "#111") {
  ctx.save();
  ctx.translate(cx, cy);
  const angle = orientation === "up" ? 0 : orientation === "right" ? Math.PI / 2 : orientation === "down" ? Math.PI : -Math.PI / 2;
  ctx.rotate(angle);
  ctx.fillStyle = color;
  // 画一个“E”：竖干 + 三个横杠
  const w = size;
  const t = Math.max(1, Math.round(size / 6));
  // 竖干
  ctx.fillRect(-w / 2, -w / 2, t, w);
  // 上横
  ctx.fillRect(-w / 2, -w / 2, w, t);
  // 中横
  ctx.fillRect(-w / 2, -t / 2, w * 0.7, t);
  // 下横
  ctx.fillRect(-w / 2, w / 2 - t, w, t);
  ctx.restore();
}

// 将像素/mm/视距换算为最小可分辨角度，最终计算 logMAR 与近似 Snellen
function acuityFromOptotype(sizeMM: number, viewingMM: number) {
  // Tumbling E 标准：字高 subtend 5 arcmin at threshold
  // 角度(弧度) ≈ size / distance
  const radians = sizeMM / viewingMM;
  const degrees = radians * (180 / Math.PI);
  const arcmin = degrees * 60;
  // logMAR 定义：MAR 的 log10，MAR 以分角分(minute of arc)
  const MAR = arcmin / 5; // E字整体高对应5分角，细节分辨约为1分角，这里按标准换算
  const logMAR = Math.log10(Math.max(0.01, MAR));
  // 粗略换算 Snellen (米)：Snellen 分母约等于 6 × 10^logMAR
  const snellenDen = 6 * Math.pow(10, logMAR);
  return { MAR, logMAR, snellenDen };
}

export function VisionTest({ onComplete }: VisionTestProps) {
  const { speak, toggle, enabled } = useTextToSpeech();
  const { dict } = useLanguage();
  const t = dict.games.visionTest;
  const common = dict.games.common;
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState<"intro" | "calibrate" | "practice" | "test" | "result">("intro");
  const [ppi, setPpi] = useState<number | null>(null);
  const [pxPerMM, setPxPerMM] = useState<number | null>(null);
  // 理想测试距离（用于几何换算）；实际用户往往略近，这里采用 600mm 并在后面收紧尺寸系数
  const [viewingMM] = useState(600);
  const [guideWidthMM] = useState(85.6); // 校准卡：信用卡宽 85.6mm
  const [guidePx, setGuidePx] = useState(300);
  const [orientation, setOrientation] = useState<Orientation>("up");
  // 以 logMAR 为核心自适应参数，科学控制 E 字大小
  const BASE_LOGMAR = 0.1; // 约 6/7.5 行，初始更克制，避免过大
  const [currentLogMAR, setCurrentLogMAR] = useState(BASE_LOGMAR);
  const [trial, setTrial] = useState(0);
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState<{ sizeMM: number; logMAR: number; correct: boolean }[]>([]);
  // 双眼流程
  const [eye, setEye] = useState<"left" | "right">("left");
  const [leftResult, setLeftResult] = useState<any | null>(null);
  const [rightResult, setRightResult] = useState<any | null>(null);
  const MAX_TRIALS = 25;
  const STEP_LOG = 0.1; // 3-down 1-up 单步 0.1 logMAR

  // Helper to get localized eye name
  const getEyeName = useCallback((e: "left" | "right") => {
    return e === "left" ? t.result.leftEye : t.result.rightEye;
  }, [t]);

  // 从 logMAR 计算 E 字高度（mm）
  const mmFromLogMAR = useCallback((logmar: number) => {
    const arcmin = 5 * Math.pow(10, logmar); // E 总高对应的角分
    const radians = (arcmin / 60) * (Math.PI / 180);
    // 使用精准公式：height = 2 * d * tan(theta/2)
    const physicalMM = 2 * viewingMM * Math.tan(radians / 2);
    return physicalMM;
  }, [viewingMM]);

  const sizeMM = useMemo(() => mmFromLogMAR(currentLogMAR), [currentLogMAR, mmFromLogMAR]);

  const sizePx = useMemo(() => {
    if (!pxPerMM) return 60;
    return Math.max(4, Math.round(sizeMM * pxPerMM));
  }, [pxPerMM, sizeMM]);

  // 画布渲染
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    // 限制尺寸不超过画布，保留边距避免裁剪；也允许更小像素尺寸以增加难度
    const margin = 12;
    const maxSize = Math.max(4, Math.min(sizePx, Math.min(w, h) - margin * 2));
    // 居中绘制 E（以中心为旋转原点）
    drawE(ctx, w / 2, h / 2, maxSize, orientation);
  }, [orientation, sizePx, trial]);

  // 引导语音
  useEffect(() => {
    const eyeName = getEyeName(eye);
    if (step === "intro") {
      speak(t.intro.tts);
    } else if (step === "calibrate") {
      speak(t.calibration.tts);
    } else if (step === "practice") {
      speak(t.process.ttsPractice.replace("{eye}", eyeName));
    } else if (step === "test") {
      speak(t.process.ttsTest.replace("{eye}", eyeName));
    } else if (step === "result") {
      speak(t.process.ttsFinish.replace("{eye}", eyeName));
    }
  }, [step, speak, eye, t, getEyeName]);

  // 校准：根据用户拖动的像素宽度与已知 85.6mm，得到 px/mm
  const confirmCalibration = useCallback(() => {
    const ppm = guidePx / guideWidthMM;
    setPxPerMM(ppm);
    // 简单推算 PPI (每英寸像素)
    setPpi(ppm * 25.4);
    // 从左眼开始
    setEye("left");
    setCurrentLogMAR(BASE_LOGMAR);
    setStep("practice");
  }, [guidePx, guideWidthMM]);

  // 随机方向
  const randomOrientation = useCallback((): Orientation => {
    const dirs: Orientation[] = ["up", "down", "left", "right"];
    return dirs[Math.floor(Math.random() * 4)];
  }, []);

  // 处理作答
  const respond = useCallback(
    (resp: Orientation) => {
      const correct = resp === orientation;
      setHistory((h) => [...h, { sizeMM, logMAR: currentLogMAR, correct }]);
      let nextLog = currentLogMAR;
      let nextStreak = streak;
      if (correct) {
        nextStreak += 1;
        if (nextStreak >= 3) {
          // 3 下调 1 次（更小的字）：logMAR 下降
          nextLog = Math.max(-0.3, Number((currentLogMAR - STEP_LOG).toFixed(2)));
          nextStreak = 0;
        }
      } else {
        // 错一次放大一次（更容易）：logMAR 上升
        nextLog = Math.min(1.0, Number((currentLogMAR + STEP_LOG).toFixed(2)));
        nextStreak = 0;
      }
      setStreak(nextStreak);
      setCurrentLogMAR(nextLog);
      setTrial((t) => t + 1);
      setOrientation(randomOrientation());
      if (trial + 1 >= MAX_TRIALS) {
        setStep("result");
      }
    },
    [orientation, currentLogMAR, sizeMM, streak, trial, randomOrientation]
  );

  // 方向键
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (step !== "practice" && step !== "test") return;
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        const map: Record<string, Orientation> = {
          ArrowUp: "up",
          ArrowDown: "down",
          ArrowLeft: "left",
          ArrowRight: "right",
        };
        respond(map[e.key]);
        if (step === "practice" && trial >= 5) {
          setStep("test");
          setTrial(0);
          setHistory([]);
          setStreak(0);
          setCurrentLogMAR(BASE_LOGMAR);
          setOrientation(randomOrientation());
          speak(t.process.ttsPracticeEnd);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [respond, speak, step, trial, randomOrientation, t]);

  // 基于当前历史计算阈值（logMAR 平均）与派生指标
  const computeResult = useCallback((hist: { sizeMM: number; logMAR: number; correct: boolean }[]) => {
    if (hist.length === 0) return null;
    const last = hist.slice(-6);
    const avgMM = last.reduce((a, b) => a + b.sizeMM, 0) / last.length;
    const acu = acuityFromOptotype(avgMM, viewingMM);
    // 直接用物理尺寸反推的 logMAR，更一致
    const score = Math.max(0, Math.min(100, Math.round((1.0 - acu.logMAR) * 100)));
    return { avgSizeMM: avgMM, logMAR: acu.logMAR, snellenDen: acu.snellenDen, MAR: acu.MAR, score };
  }, [viewingMM]);

  const result = useMemo(() => computeResult(history), [computeResult, history]);

  // 完成提交
  const finish = useCallback(() => {
    if (!leftResult || !rightResult) return;
    onComplete({
      score: Math.round((leftResult.score + rightResult.score) / 2),
      data: {
        ppi,
        pxPerMM,
        viewingMM,
        trialsLeft: leftResult.trials,
        trialsRight: rightResult.trials,
        left: {
          avgOptotypeMM: Number(leftResult.avgSizeMM.toFixed(2)),
          logMAR: Number(leftResult.logMAR.toFixed(2)),
          snellen6m: Number(leftResult.snellenDen.toFixed(1)),
          MAR: Number(leftResult.MAR.toFixed(2)),
          score: leftResult.score,
        },
        right: {
          avgOptotypeMM: Number(rightResult.avgSizeMM.toFixed(2)),
          logMAR: Number(rightResult.logMAR.toFixed(2)),
          snellen6m: Number(rightResult.snellenDen.toFixed(1)),
          MAR: Number(rightResult.MAR.toFixed(2)),
          score: rightResult.score,
        },
      },
    });
  }, [leftResult, onComplete, ppi, pxPerMM, rightResult, viewingMM]);

  return (
    <div className="card" style={{ padding: 24 }}>
      <button
        className="btn"
        style={{ position: "absolute", top: 16, right: 16, padding: 8, background: "transparent", border: "none", fontSize: "1.2rem" }}
        onClick={toggle}
        title={enabled ? common.mute : common.unmute}
      >
        {enabled ? "🔊" : "🔇"}
      </button>

      {step === "intro" && (
        <div style={{ textAlign: "center" }}>
          <h2>{t.intro.title}</h2>
          <p style={{ color: "var(--text-secondary)" }}>
            {t.intro.desc1}<br />
            {t.intro.desc2}<br />
            {t.intro.desc3}
          </p>
          <button className="btn btn-primary" onClick={() => setStep("calibrate")}>{t.intro.btn}</button>
        </div>
      )}

      {step === "calibrate" && (
        <div>
          <h2>{t.calibration.title}</h2>
          <p style={{ color: "var(--text-secondary)" }}>
            {t.calibration.desc}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <input type="range" min={100} max={800} value={guidePx} onChange={(e) => setGuidePx(parseInt(e.target.value, 10))} style={{ flex: 1 }} />
            <span style={{ width: 80, textAlign: "right" }}>{guidePx}px</span>
          </div>
          <div style={{ marginTop: 16, display: "flex", justifyContent: "center" }}>
            <div style={{ width: guidePx, height: 24, background: "#34d399", borderRadius: 6 }} />
          </div>
          <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
            <button className="btn btn-secondary" onClick={() => setStep("intro")}>{t.calibration.back}</button>
            <button className="btn btn-primary" onClick={confirmCalibration}>{t.calibration.confirm}</button>
          </div>
        </div>
      )}

      {(step === "practice" || step === "test") && (
        <div>
          <h2>{step === "practice" ? t.process.practiceTitle.replace("{eye}", getEyeName(eye)) : t.process.testTitle.replace("{eye}", getEyeName(eye))}</h2>
          <p style={{ color: "var(--text-secondary)" }}>
            {t.process.desc}<br />
            {/* 当前大小：{sizeMM.toFixed(2)} mm（{pxPerMM ? Math.round(sizePx) : "--"} px），估计行：6/{(6 * Math.pow(10, currentLogMAR)).toFixed(1)} */}
          </p>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
            <canvas ref={canvasRef} width={350} height={350} style={{ border: "1px solid var(--border-color)", background: "#fff", maxWidth: "100%" }} />
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn btn-secondary" onClick={() => respond("up")}>{t.process.up}</button>
            <button className="btn btn-secondary" onClick={() => respond("down")}>{t.process.down}</button>
            <button className="btn btn-secondary" onClick={() => respond("left")}>{t.process.left}</button>
            <button className="btn btn-secondary" onClick={() => respond("right")}>{t.process.right}</button>
          </div>
          <div style={{ marginTop: 12, textAlign: "center", color: "var(--text-secondary)" }}>{common.progress}: {trial} / {MAX_TRIALS}</div>
        </div>
      )}

      {step === "result" && result && (
        <div style={{ textAlign: "center" }}>
          <h2>{eye === "left" ? t.result.leftTitle : t.result.rightTitle}</h2>
          <p style={{ color: "var(--text-secondary)" }}>
            {t.result.avgSize}: {result.avgSizeMM.toFixed(2)} mm<br />
            {t.result.logMAR}: {result.logMAR.toFixed(2)}<br />
            {t.result.snellen}: 6 / {result.snellenDen.toFixed(1)}
          </p>
          {eye === "left" ? (
            <button
              className="btn btn-primary"
              onClick={() => {
                setLeftResult({ ...result, trials: history.length });
                // 切换到右眼并重置流程
                setEye("right");
                setTrial(0);
                setHistory([]);
                setStreak(0);
                setCurrentLogMAR(BASE_LOGMAR);
                setOrientation("up");
                setStep("practice");
                speak(t.process.ttsSwitch);
              }}
            >
              {t.result.nextEye}
            </button>
          ) : (
            <>
              <div style={{ marginBottom: 16 }}>
                {leftResult && (
                  <div style={{ fontSize: "0.95rem", color: "var(--text-secondary)" }}>
                    {t.result.leftEye} {t.result.logMAR}: {leftResult.logMAR.toFixed(2)}，Snellen：6/{leftResult.snellenDen.toFixed(1)}
                  </div>
                )}
                <div style={{ fontSize: "0.95rem", color: "var(--text-secondary)" }}>
                  {t.result.rightEye} {t.result.logMAR}: {result.logMAR.toFixed(2)}，Snellen：6/{result.snellenDen.toFixed(1)}
                </div>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setRightResult({ ...result, trials: history.length });
                  finish();
                }}
              >
                {t.result.save}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
