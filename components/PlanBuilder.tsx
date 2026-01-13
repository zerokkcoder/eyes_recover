"use client";
import React, { useMemo, useState } from "react";
import { PlanItem } from "@/lib/types";

export interface PlanBuilderProps {
  initial: PlanItem[];
  onChange: (plan: PlanItem[]) => void;
}

/**
 * 训练计划构建器
 * 基于目标与时间预算生成每周训练安排
 * @param props 初始计划与变更回调
 */
export function PlanBuilder(props: PlanBuilderProps) {
  const { initial, onChange } = props;
  const [goal, setGoal] = useState<"舒适用眼" | "集合不足支持" | "弱视感知学习">(
    "舒适用眼"
  );
  const [budgetMin, setBudgetMin] = useState(150);

  /**
   * 根据目标生成建议的计划模板
   */
  const template = useMemo<PlanItem[]>(() => {
    if (goal === "舒适用眼") {
      return [
        { id: "near-far", name: "近-远聚焦", sessions: 5, minutes: 10 },
        { id: "saccades", name: "眼跳练习", sessions: 3, minutes: 8 },
        { id: "breaks", name: "规律休息（20-20-灵活）", sessions: 7, minutes: 0 },
        { id: "outdoor", name: "户外自然光暴露", sessions: 7, minutes: 40 },
      ];
    }
    if (goal === "集合不足支持") {
      return [
        { id: "convergence", name: "集合训练（家庭巩固）", sessions: 5, minutes: 12 },
        { id: "near-far", name: "近-远聚焦", sessions: 5, minutes: 8 },
        { id: "saccades", name: "眼跳练习", sessions: 3, minutes: 8 },
      ];
    }
    return [
      { id: "pl", name: "对比度/定位感知任务（单眼）", sessions: 5, minutes: 15 },
      { id: "breaks", name: "规律休息与视距切换", sessions: 7, minutes: 0 },
    ];
  }, [goal]);

  const scaled = useMemo(() => {
    const base = template.reduce((sum, p) => sum + p.sessions * p.minutes, 0);
    if (base === 0) return template;
    const factor = budgetMin / base;
    return template.map((p) => ({
      ...p,
      minutes: Math.max(0, Math.round(p.minutes * factor)),
    }));
  }, [template, budgetMin]);

  return (
    <div className="card">
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-end", marginBottom: 24 }}>
        <label style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ fontWeight: 500, color: "var(--text-main)" }}>训练目标</span>
          <select
            value={goal}
            onChange={(e) =>
              setGoal(e.target.value as "舒适用眼" | "集合不足支持" | "弱视感知学习")
            }
            style={{ minWidth: 200 }}
          >
            <option>舒适用眼</option>
            <option>集合不足支持</option>
            <option>弱视感知学习</option>
          </select>
        </label>
        <label style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ fontWeight: 500, color: "var(--text-main)" }}>每周时间预算（分钟）</span>
          <input
            type="number"
            value={budgetMin}
            min={60}
            max={600}
            onChange={(e) => setBudgetMin(parseInt(e.target.value || "0", 10))}
            style={{ width: 120 }}
          />
        </label>
        <button className="btn btn-primary" onClick={() => onChange(scaled)}>保存计划</button>
      </div>
      
      <div style={{ background: "var(--background-color)", padding: 16, borderRadius: 8 }}>
        <h3 style={{ fontSize: "1.1rem", marginBottom: 16 }}>建议方案</h3>
        <ul style={{ paddingLeft: 20, margin: 0 }}>
          {scaled.map((p) => (
            <li key={p.id} style={{ marginBottom: 8 }}>
              <strong>{p.name}</strong>：每周 {p.sessions} 次，每次 {p.minutes} 分钟
            </li>
          ))}
        </ul>
      </div>
      <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginTop: 16 }}>
        注：弱视训练与集合不足的正式治疗建议遵循医生处方与随访；户外时间有助于预防近视发生。
      </p>
    </div>
  );
}
