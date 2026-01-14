"use client";
import React, { useEffect, useState } from "react";
import { loadRecords, exportRecords, importRecords } from "@/lib/storage";
import { RecordItem } from "@/lib/types";
import { useLanguage } from "@/components/LanguageProvider";

export default function RecordsPage() {
  const { dict } = useLanguage();
  const [records, setRecords] = useState<RecordItem[]>([]);
  
  useEffect(() => {
    setRecords(loadRecords());
  }, []);

  // Filter for session summaries
  const sessions = records.filter(r => r.type === "session-summary");
  const totalMinutes = Math.round(records.reduce((acc, r) => acc + r.durationSec, 0) / 60);
  const totalSessions = sessions.length;

  // Calculate simple streak
  // Sort sessions by date desc
  const sortedSessions = [...sessions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  let streak = 0;
  if (sortedSessions.length > 0) {
    let lastDate = new Date(sortedSessions[0].date);
    streak = 1;
    // This is a very rough streak calc
    for (let i = 1; i < sortedSessions.length; i++) {
      const current = new Date(sortedSessions[i].date);
      const diffDays = Math.floor((lastDate.getTime() - current.getTime()) / (1000 * 3600 * 24));
      if (diffDays === 1) {
        streak++;
        lastDate = current;
      } else if (diffDays === 0) {
        continue; // Same day
      } else {
        break;
      }
    }
  }

  return (
    <section>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
        <div>
          <h1>{dict.records.title}</h1>
          <p style={{ color: "var(--text-secondary)", marginBottom: 0 }}>{dict.records.subtitle}</p>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button
            className="btn btn-secondary"
            onClick={() => {
              const blob = exportRecords();
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = `eyes-records-${Date.now()}.json`;
              a.click();
              URL.revokeObjectURL(url);
            }}
          >
            {dict.records.export}
          </button>
          <label className="btn btn-secondary" style={{ cursor: "pointer" }}>
            {dict.records.import}
            <input
              type="file"
              accept="application/json"
              style={{ display: "none" }}
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const text = await file.text();
                importRecords(text);
                setRecords(loadRecords());
              }}
            />
          </label>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid-2" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", marginBottom: 32 }}>
        <div className="card" style={{ textAlign: "center", padding: 24 }}>
          <div style={{ fontSize: "2.5rem", fontWeight: "bold", color: "var(--primary-color)" }}>{totalSessions}</div>
          <div style={{ color: "var(--text-secondary)" }}>{dict.records.stats.sessions}</div>
        </div>
        <div className="card" style={{ textAlign: "center", padding: 24 }}>
          <div style={{ fontSize: "2.5rem", fontWeight: "bold", color: "var(--primary-color)" }}>{totalMinutes}</div>
          <div style={{ color: "var(--text-secondary)" }}>{dict.records.stats.time}</div>
        </div>
        <div className="card" style={{ textAlign: "center", padding: 24 }}>
          <div style={{ fontSize: "2.5rem", fontWeight: "bold", color: "var(--primary-color)" }}>{streak}</div>
          <div style={{ color: "var(--text-secondary)" }}>{dict.records.stats.streak}</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card" style={{ gridColumn: "span 2" }}>
          <h2>{dict.records.details}</h2>
          <div style={{ maxHeight: 600, overflowY: "auto" }}>
            {records.length > 0 ? (
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {records.slice().reverse().map((r) => (
                  <li key={r.id} style={{ 
                    padding: "16px", 
                    borderBottom: "1px solid var(--border-color)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: r.type === "session-summary" ? "var(--background-color)" : "transparent",
                    borderRadius: r.type === "session-summary" ? 8 : 0,
                    marginBottom: r.type === "session-summary" ? 8 : 0
                  }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <strong style={{ 
                          fontSize: r.type === "session-summary" ? "1.1rem" : "1rem",
                          color: r.type === "session-summary" ? "var(--primary-color)" : "var(--text-main)" 
                        }}>
                          {(dict.records.types as any)[r.type] || r.type}
                        </strong>
                        {r.sessionId && <span style={{ fontSize: "0.8rem", background: "#eee", padding: "2px 6px", borderRadius: 4 }}>Session Part</span>}
                      </div>
                      <div style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: 4 }}>
                        {new Date(r.date).toLocaleString()} | {dict.records.duration.replace("{sec}", Math.round(r.durationSec).toString())}
                        {r.note && <span style={{ marginLeft: 8 }}>- {r.note}</span>}
                      </div>

                      {/* Show extra data if available */}
                      {r.data && (
                        <div style={{ fontSize: "0.85rem", color: "#666", marginTop: 4 }}>
                           {JSON.stringify(r.data).slice(0, 100)}...
                        </div>
                      )}
                    </div>
                    {r.type === "session-summary" && (
                      <div style={{ fontSize: "1.5rem" }}>🏅</div>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <div style={{ textAlign: "center", padding: 40, color: "var(--text-secondary)" }}>
                <p>{dict.records.empty.desc}</p>
                <a href="/training" className="btn btn-primary">{dict.records.empty.btn}</a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
