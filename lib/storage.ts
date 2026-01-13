import { PlanItem, RecordItem } from "./types";

const KEY_RECORDS = "eyes.records.v1";
const KEY_PLAN = "eyes.plan.v1";

/**
 * 读取所有训练记录
 */
export function loadRecords(): RecordItem[] {
  if (typeof window === "undefined") return [];
  const txt = window.localStorage.getItem(KEY_RECORDS);
  if (!txt) return [];
  try {
    const arr = JSON.parse(txt) as RecordItem[];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

/**
 * 保存一条训练记录
 * @param item 记录条目
 */
export function saveRecord(item: RecordItem) {
  if (typeof window === "undefined") return;
  const cur = loadRecords();
  cur.push(item);
  window.localStorage.setItem(KEY_RECORDS, JSON.stringify(cur));
}

/**
 * 导出训练记录为 JSON Blob
 */
export function exportRecords() {
  const cur = loadRecords();
  return new Blob([JSON.stringify(cur, null, 2)], { type: "application/json" });
}

/**
 * 从 JSON 文本导入记录
 * @param jsonText JSON 字符串
 */
export function importRecords(jsonText: string) {
  try {
    const arr = JSON.parse(jsonText);
    if (Array.isArray(arr)) {
      window.localStorage.setItem(KEY_RECORDS, JSON.stringify(arr));
    }
  } catch {
    // ignore
  }
}

/**
 * 读取训练计划
 */
export function loadPlan(): PlanItem[] {
  if (typeof window === "undefined") return [];
  const txt = window.localStorage.getItem(KEY_PLAN);
  if (!txt) return [];
  try {
    const arr = JSON.parse(txt) as PlanItem[];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

/**
 * 保存训练计划
 * @param plan 计划数组
 */
export function savePlan(plan: PlanItem[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY_PLAN, JSON.stringify(plan));
}
