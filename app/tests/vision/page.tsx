"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { VisionTest } from "@/components/tests/VisionTest";
import { saveRecord } from "@/lib/storage";
import { useLanguage } from "@/components/LanguageProvider";

export default function VisionTestPage() {
  const router = useRouter();
  const { dict } = useLanguage();
  const t = dict.games.visionTest;

  const handleComplete = (result: { score: number; data: any }) => {
    const now = Date.now();
    const left = result.data?.left;
    const right = result.data?.right;
    const overallLogMAR = left && right ? (left.logMAR + right.logMAR) / 2 : left?.logMAR ?? right?.logMAR;
    const overallSnellen = left && right ? (left.snellen6m + right.snellen6m) / 2 : left?.snellen6m ?? right?.snellen6m;

    saveRecord({
      id: `vision-${now}`,
      type: "vision-test",
      durationSec: (result.data?.trialsLeft ?? 0) * 3 + (result.data?.trialsRight ?? 0) * 3 || 180,
      rpe: 2,
      note: `${t.title} ${dict.common.actions.complete} (${t.result.leftEye} logMAR: ${left?.logMAR?.toFixed?.(2) ?? "--"}, ${t.result.rightEye} logMAR: ${right?.logMAR?.toFixed?.(2) ?? "--"})`,
      date: new Date(now).toISOString(),
      data: result.data,
      sessionId: `session-${now}`
    });
    alert(
      `${t.result.testComplete}\n` +
      `${t.result.leftEye}: logMAR ${left?.logMAR?.toFixed?.(2) ?? "--"}, Snellen 6/${left?.snellen6m ?? "--"}\n` +
      `${t.result.rightEye}: logMAR ${right?.logMAR?.toFixed?.(2) ?? "--"}, Snellen 6/${right?.snellen6m ?? "--"}\n` +
      (overallLogMAR != null ? `${t.result.average}: logMAR ${overallLogMAR.toFixed(2)}, Snellen 6/${overallSnellen?.toFixed?.(1)}` : "")
    );
    router.push("/records");
  };

  return (
    <div className="container" style={{ maxWidth: 840, margin: "0 auto", padding: "20px" }}>
      <VisionTest onComplete={handleComplete} />
    </div>
  );
}
