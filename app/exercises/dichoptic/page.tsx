"use client";
import React from "react";
import { DichopticGame } from "@/components/games/DichopticGame";
import { saveRecord } from "@/lib/storage";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";

export default function DichopticPage() {
  const router = useRouter();
  const { dict } = useLanguage();
  const t = dict.exercisePages.dichoptic;

  const handleComplete = (result: { score: number; data: any }) => {
    saveRecord({
      id: `dichoptic-${Date.now()}`,
      type: "dichoptic",
      durationSec: 60,
      rpe: 5,
      note: t.note.replace("{score}", result.score.toString()),
      date: new Date().toISOString(),
      data: result.data,
      sessionId: `session-${Date.now()}`
    });
    
    alert(t.alert.replace("{score}", result.score.toString()));
    router.push("/records");
  };

  return (
    <div className="container" style={{ maxWidth: 800, margin: "0 auto", padding: "20px" }}>
      <DichopticGame onComplete={handleComplete} />
    </div>
  );
}
