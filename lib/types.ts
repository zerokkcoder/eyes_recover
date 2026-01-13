export interface RecordItem {
  id: string;
  type: "near-far" | "saccades" | "convergence" | "pl" | "session-summary" | string;
  durationSec: number;
  rpe: number;
  note?: string;
  date: string;
  data?: any; // 用于存储额外的量化数据（如集合近点距离等）
  sessionId?: string; // 关联的训练会话ID
}

