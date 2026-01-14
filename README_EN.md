# Eyes Recover - Scientific Vision Training

[中文](./README.md) | **English**

**Eyes Recover** is an evidence-based platform for vision recovery training, designed to help relieve digital eye strain, convergence insufficiency (CI), and assist in amblyopia perceptual learning through interactive exercises.

![Eyes Recover Home Preview](docs/eyes_recover_en.png)

## ✨ Features

*   **🚀 Daily Challenge**: A quick 5-minute routine including saccades, accommodation, and convergence exercises.
*   **🎯 Exercise Library**:
    *   **Near-Far Focus**: Relieves ciliary muscle strain.
    *   **Saccades**: Improves eye movement flexibility and reading efficiency.
    *   **Convergence**: Enhances binocular coordination and vergence.
    *   **Perceptual Learning (Gabor)**: Contrast sensitivity training based on Gabor patches.
    *   **Dichoptic Training**: Anti-suppression training using Red/Cyan glasses.
*   **🧪 Vision Test**: Online vision self-test based on LogMAR standards (supports monocular testing and screen calibration).
*   **📊 Progress Tracking**: Local storage of training records with visualization of streaks and duration.
*   **🌍 Internationalization**: Built-in English/Chinese support with TTS voice guidance.

## 🛠️ Tech Stack

*   **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
*   **Language**: TypeScript
*   **UI**: React, CSS Variables (Lightweight, no heavy UI libraries)
*   **State Management**: React Context + Hooks
*   **Storage**: LocalStorage (Privacy-first, no backend)

## 🚀 Getting Started

### Prerequisites
*   Node.js 18+

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/eyes-recover.git
    cd eyes-recover
    ```

2.  Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📄 License

© 2024 Eyes Recover Scientific Training. For educational and reference purposes only.
