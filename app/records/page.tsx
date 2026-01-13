"use client";
import React, { useEffect, useState } from "react";
import { loadRecords, saveRecord, exportRecords, importRecords } from "@/lib/storage";
import { RecordItem } from "@/lib/types";

/**
 * 将训练记录分组统计总时长
 * @param list 记录列表
 */
function summarizeByType(list: RecordItem[]) {
  const map = new Map<string, number>();
  for (const r of list) {
    map.set(r.type, (map.get(r.type) || 0) + r.durationSec);
  }
  return Array.from(map.entries()).map(([type, sec]) => ({ type, minutes: Math.round(sec / 60) }));
}

export default function RecordsPage() {
  const [records, setRecords] = useState<RecordItem[]>([]);
  useEffect(() => {
    setRecords(loadRecords());
  }, []);

  return (
    <section>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
        <div>
          <h1>训练记录</h1>
          <p style={{ color: "var(--text-secondary)", marginBottom: 0 }}>查看您的历史训练数据与统计</p>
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
            导出 JSON
          </button>
          <label className="btn btn-secondary" style={{ cursor: "pointer" }}>
            导入 JSON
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

      <div className="grid-2">
        <div className="card">
          <h2>📊 训练统计</h2>
          {records.length > 0 ? (
            <ul style={{ paddingLeft: 20 }}>
              {summarizeByType(records).map((s) => (
                <li key={s.type} style={{ marginBottom: 8, fontSize: "1.1rem" }}>
                  <span style={{ fontWeight: 500 }}>{s.type}</span>: {s.minutes} 分钟
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ color: "var(--text-secondary)" }}>暂无数据</p>
          )}
        </div>

        <div className="card">
          <h2>🕒 近期记录</h2>
          <div style={{ maxHeight: 400, overflowY: "auto" }}>
            {records.length > 0 ? (
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {records.slice().reverse().map((r) => (
                  <li key={r.id} style={{ 
                    padding: "12px 0", 
                    borderBottom: "1px solid var(--border-color)"
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <strong style={{ color: "var(--primary-color)" }}>{r.type}</strong>
                      <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                        {new Date(r.date).toLocaleString()}
                      </span>
                    </div>
                    <div style={{ fontSize: "0.95rem" }}>
                      时长: {Math.round(r.durationSec / 60)} 分钟 | 强度: {r.rpe}/5
                      {r.note && <span style={{ marginLeft: 8, color: "var(--text-secondary)" }}>({r.note})</span>}
                    </div>
                    {r.data?.type === "assessment" && (
                      <div style={{ 
                        marginTop: 8, 
                        background: "var(--accent-color)", 
                        padding: "8px 12px", 
                        borderRadius: 4,
                        fontSize: "0.9rem",
                        color: "var(--primary-hover)"
                      }}>
                        <strong>NPC 评估:</strong> 破裂点 {r.data.breakPoint} cm, 恢复点 {r.data.recoveryPoint} cm
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ color: "var(--text-secondary)" }}>暂无记录</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
