# Eyes Recover - 科学视力恢复训练

[English](./README_EN.md) | **中文**

**Eyes Recover** 是一个基于科学循证的视力恢复训练平台，旨在通过互动练习帮助缓解数码眼疲劳、集合不足（CI）及辅助弱视感知学习。

![Eyes Recover 首页预览](docs/eyes_recover_zh.png)

## ✨ 主要功能

*   **🚀 每日挑战**：5分钟快速流程，包含眼跳、调节与集合训练，适合日常护眼。
*   **🎯 练习库**：
    *   **近-远聚焦**：缓解睫状肌疲劳。
    *   **眼跳训练 (Saccades)**：提升眼球运动灵活性与阅读效率。
    *   **集合/调节训练**：改善双眼协调与集合功能。
    *   **弱视感知 (Gabor)**：基于 Gabor 斑的对比度敏感度训练。
    *   **双眼分视 (Dichoptic)**：红蓝眼镜辅助的抗抑制训练。
*   **🧪 视力测试**：基于 LogMAR 标准的在线视力自测（支持左右眼独立测试与校准）。
*   **📊 数据记录**：本地化存储训练记录，可视化展示坚持天数与时长统计。
*   **🌍 国际化支持**：内置中/英双语切换，支持 TTS 语音引导。

## 🛠️ 技术栈

*   **框架**: [Next.js 14](https://nextjs.org/) (App Router)
*   **语言**: TypeScript
*   **UI**: React, CSS Variables (无第三方 UI 库依赖，轻量级)
*   **状态管理**: React Context + Hooks
*   **数据存储**: LocalStorage (隐私优先，无后端)

## 🚀 快速开始

### 环境要求
*   Node.js 18+

### 安装与运行

1.  克隆项目：
    ```bash
    git clone https://github.com/your-username/eyes-recover.git
    cd eyes-recover
    ```

2.  安装依赖：
    ```bash
    npm install
    # 或
    yarn install
    # 或
    pnpm install
    ```

3.  启动开发服务器：
    ```bash
    npm run dev
    ```

4.  打开浏览器访问 [http://localhost:3000](http://localhost:3000)

## 📄 许可证

© 2024 Eyes Recover Scientific Training. 本项目仅供学习与参考。
