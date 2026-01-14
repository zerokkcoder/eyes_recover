"use client";
import { ExerciseTimer } from "@/components/ExerciseTimer";
import { saveRecord } from "@/lib/storage";
import { useLanguage } from "@/components/LanguageProvider";


export default function NearFarPage() {
  const { dict } = useLanguage();
  const t = dict.exercisePages.nearFar;

  function logNearFar(durationSec: number, quality: number) {
    saveRecord({
      id: `nearfar-${Date.now()}`,
      type: "near-far",
      durationSec,
      rpe: quality,
      note: t.note,
      date: new Date().toISOString(),
    });
  }

  return (
    <section>
      <h1>{t.title}</h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>
        {t.desc}
      </p>
      <div className="grid-2">
        <div className="card" style={{ minHeight: 200, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h3 style={{ marginTop: 0 }}>{t.nearTarget}</h3>
          <p style={{ fontSize: 32, letterSpacing: 4, fontWeight: "bold", color: "var(--primary-color)", margin: "16px 0" }}>ABCDE</p>
          <p style={{ color: "var(--text-secondary)", margin: 0 }}>{t.nearInstruction}</p>
        </div>
        <div className="card" style={{ minHeight: 200, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h3 style={{ marginTop: 0 }}>{t.farTarget}</h3>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem" }}>
            👁️ {t.farInstruction}
          </p>
        </div>
      </div>
      <div style={{ marginTop: 24 }}>
        <ExerciseTimer
          workSec={30}
          restSec={15}
          rounds={6}
          onFinish={(total) => logNearFar(total, 3)}
        />
      </div>
      <p style={{ marginTop: 24, fontSize: "0.9rem", color: "var(--text-secondary)", background: "var(--background-color)", padding: 12, borderRadius: 6 }}>
        <strong>{dict.home.warning.title}:</strong> {t.warning}
      </p>
    </section>
  );
}
