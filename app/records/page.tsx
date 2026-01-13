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
      <h1>训练记录</h1>
      <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
        <button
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
        <label style={{ border: "1px solid #ccc", padding: "6px 8px", cursor: "pointer" }}>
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
      <h3>近期记录</h3>
      <ul>
        {records.map((r) => (
          <li key={r.id}>
            [{new Date(r.date).toLocaleString()}] {r.type} - {Math.round(r.durationSec / 60)} 分钟
            ，强度 {r.rpe}，{r.note}
            {r.data?.type === "assessment" && (
              <div style={{ fontSize: 12, color: "#666", marginLeft: 20 }}>
                NPC 评估: 破裂点 {r.data.breakPoint} cm, 恢复点 {r.data.recoveryPoint} cm
              </div>
            )}
          </li>
        ))}
        {records.length === 0 && <li>暂无记录</li>}
      </ul>
      <h3>按类型统计</h3>
      <ul>
        {summarizeByType(records).map((s) => (
          <li key={s.type}>
            {s.type}: {s.minutes} 分钟
          </li>
        ))}
      </ul>
      <div style={{ marginTop: 12 }}>
        <button
          onClick={() => {
            // 示例快速添加
            saveRecord({
              id: `manual-${Date.now()}`,
              type: "near-far",
              durationSec: 600,
              rpe: 3,
              note: "示例记录",
              date: new Date().toISOString(),
            });
            setRecords(loadRecords());
          }}
        >
          添加示例记录
        </button>
      </div>
    </section>
  );
}
