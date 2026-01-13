"use client";
import React from "react";
import { DichopticGame } from "@/components/games/DichopticGame";
import { saveRecord } from "@/lib/storage";
import { useRouter } from "next/navigation";

export default function DichopticPage() {
  const router = useRouter();

  const handleComplete = (result: { score: number; data: any }) => {
    saveRecord({
      id: `dichoptic-${Date.now()}`,
      type: "dichoptic",
      durationSec: 60,
      rpe: 5,
      note: `分视训练完成。得分: ${result.score}`,
      date: new Date().toISOString(),
      data: result.data,
      sessionId: `session-${Date.now()}`
    });
    
    alert(`训练完成！\n得分: ${result.score}`);
    router.push("/records");
  };

  return (
    <div className="container" style={{ maxWidth: 800, margin: "0 auto", padding: "20px" }}>
      <DichopticGame onComplete={handleComplete} />
    </div>
  );
}
