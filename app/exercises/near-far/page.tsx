"use client";
import { ExerciseTimer } from "@/components/ExerciseTimer";
import { saveRecord } from "@/lib/storage";

/**
 * 记录近远聚焦训练完成情况
 * @param durationSec 训练时长（秒）
 * @param quality 主观质量评分 1-5
 */
function logNearFar(durationSec: number, quality: number) {
  saveRecord({
    id: `nearfar-${Date.now()}`,
    type: "near-far",
    durationSec,
    rpe: quality,
    note: "近-远聚焦训练",
    date: new Date().toISOString(),
  });
}

export default function NearFarPage() {
  return (
    <section>
      <h1>近-远聚焦训练</h1>
      <p>
        按照提示在屏幕近距离目标与远距离目标（例如窗外或室内远点）之间交替聚焦。
        每次聚焦 2-3 秒，持续若干循环。该练习旨在缓解长时间近距用眼的调节负荷与不适。
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
          alignItems: "center",
        }}
      >
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: 8,
            padding: 16,
            minHeight: 200,
          }}
        >
          <h3>近点目标</h3>
          <p style={{ fontSize: 24, letterSpacing: 2 }}>近点：ABCDE</p>
          <p style={{ color: "#666" }}>将视线聚焦屏幕上的字样 2-3 秒</p>
        </div>
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: 8,
            padding: 16,
            minHeight: 200,
          }}
        >
          <h3>远点目标</h3>
          <p style={{ color: "#666" }}>
            看向室内远处或窗外远点，尽量清晰辨认 2-3 秒
          </p>
        </div>
      </div>
      <div style={{ marginTop: 16 }}>
        <ExerciseTimer
          workSec={30}
          restSec={15}
          rounds={6}
          onFinish={(total) => logNearFar(total, 3)}
        />
      </div>
      <p style={{ marginTop: 12, color: "#666" }}>
        提示：若佩戴框架或隐形眼镜，请按医生处方佩戴；若出现视物重影、眼痛或持续不适，请停止并就医。
      </p>
    </section>
  );
}
