"use client";
import React, { useMemo, useState } from "react";
import { PlanBuilder } from "@/components/PlanBuilder";
import { loadPlan, savePlan } from "@/lib/storage";
import { PlanItem } from "@/lib/types";

export default function PlanPage() {
  const [initial] = useState<PlanItem[]>(() => loadPlan());
  const [plan, setPlan] = useState<PlanItem[]>(initial);

  const totalWeekMin = useMemo(
    () =>
      plan.reduce((sum, p) => {
        return sum + p.sessions * p.minutes;
      }, 0),
    [plan]
  );

  return (
    <section>
      <div style={{ marginBottom: 32 }}>
        <h1>训练计划</h1>
        <p style={{ color: "var(--text-secondary)" }}>
          选择目标与每周可投入时间，生成循证建议的训练安排（包含休息原则与户外时间）。
        </p>
      </div>
      <PlanBuilder
        initial={plan}
        onChange={(p) => {
          setPlan(p);
          savePlan(p);
        }}
      />
      <div className="card" style={{ marginTop: 24, textAlign: "center", background: "var(--accent-color)", borderColor: "transparent" }}>
        <p style={{ margin: 0, fontSize: "1.1rem" }}>
          每周总时长约：<strong style={{ color: "var(--primary-color)", fontSize: "1.5rem" }}>{totalWeekMin}</strong> 分钟
        </p>
      </div>
    </section>
  );
}
