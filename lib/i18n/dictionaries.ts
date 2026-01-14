export type Locale = "en" | "zh";

export interface Dictionary {
  common: {
    appName: string;
    nav: {
      training: string;
      exercises: string;
      test: string;
      records: string;
    };
    footer: {
      disclaimer: string;
      copyright: string;
    };
    actions: {
      start: string;
      stop: string;
      back: string;
      save: string;
      complete: string;
      confirm: string;
      cancel: string;
      next: string;
      prev: string;
      close: string;
    };
    unit: {
      sec: string;
      min: string;
      ms: string;
      times: string;
    };
    timer: {
      phase: { idle: string; work: string; rest: string };
      round: string;
      total: string;
    };
    notFound: {
      title: string;
      desc: string;
    };
  };
  home: {
    hero: {
      title: string;
      subtitle: string;
    };
    cards: {
      daily: { title: string; desc: string; btn: string };
      library: { title: string; desc: string; btn: string };
      records: { title: string; desc: string; btn: string };
      test: { title: string; desc: string; btn: string };
    };
    warning: {
      title: string;
      items: string[];
    };
  };
  exercises: {
    title: string;
    subtitle: string;
    items: {
      nearFar: { title: string; desc: string; btn: string };
      saccades: { title: string; desc: string; btn: string };
      convergence: { title: string; desc: string; btn: string };
      perception: { title: string; desc: string; btn: string };
      dichoptic: { title: string; desc: string; btn: string };
    };
  };
  training: {
    title: string;
    level: string;
    finish: {
      title: string;
      desc: string;
      btn: string;
      completed: string;
    };
    modes: {
      saccades: string;
      "near-far": string;
      convergence: string;
      perception: string;
      dichoptic: string;
    };
  };
  exercisePages: {
    nearFar: {
      title: string;
      desc: string;
      nearTarget: string;
      nearInstruction: string;
      farTarget: string;
      farInstruction: string;
      warning: string;
      note: string;
    };
    convergence: {
      title: string;
      tabs: { training: string; assessment: string };
      guide: string;
      speed: { label: string; slow: string; medium: string; fast: string };
      actions: { start: string; finish: string; save: string; again: string };
      disclaimer: string;
      assessment: {
        title: string;
        stepTitle: string;
        step1: string;
        step2: string;
        step3: string;
        step4: string;
        breakPoint: string;
        recoveryPoint: string;
        placeholder: string;
        saved: string;
        standards: { title: string; normal: string; risk: string };
        error: string;
      };
      note: { training: string; assessment: string };
    };
    saccades: {
      title: string;
      desc: string;
      note: string;
    };
    perception: {
      note: string;
      alert: string;
    };
    dichoptic: {
      note: string;
      alert: string;
    };
  };
  /**
   * 以上为类型声明；具体文案请在下方 en/zh 字典中给出
   */
  games: {
      common: {
        start: string;
        progress: string;
        score: string;
        time: string;
        mute: string;
        unmute: string;
        finish: string;
      };
      nearFar: {
        title: string;
        goal: string;
        instruction: string;
        near: string;
        far: string;
        lookNear: string;
        lookFar: string;
        tts: {
          start: string;
          lookNear: string;
          lookFar: string;
          finish: string;
        };
      };
      saccades: {
        title: string;
        goal: string;
        instruction: string;
        tts: {
          start: string;
          finish: string;
        };
      };
      convergence: {
        title: string;
        goal: string;
        instruction: string;
        tts: {
          start: string;
          finish: string;
        };
      };
      gabor: {
        title: string;
        goal: string;
        instruction: string;
        contrast: string;
        left: string;
        right: string;
        tts: {
          start: string;
          correct: string;
          wrong: string;
          finish: string;
        };
      };
      dichoptic: {
        title: string;
        goal: string;
        instruction: string;
        hint: string;
        tts: {
          start: string;
          finish: string;
          catch: string;
        };
      };
      visionTest: {
        title: string;
        intro: {
          title: string;
          desc1: string;
          desc2: string;
          desc3: string;
          btn: string;
          tts: string;
        };
        calibration: {
          title: string;
          desc: string;
          back: string;
          confirm: string;
          tts: string;
        };
        process: {
          practiceTitle: string;
          testTitle: string;
          desc: string;
          up: string;
          down: string;
          left: string;
          right: string;
          ttsPractice: string;
          ttsTest: string;
          ttsSwitch: string;
          ttsPracticeEnd: string;
          ttsFinish: string;
        };
        result: {
          leftTitle: string;
          rightTitle: string;
          avgSize: string;
          logMAR: string;
          snellen: string;
          nextEye: string;
          save: string;
          leftEye: string;
          rightEye: string;
          average: string;
          testComplete: string;
        };
      };
    };
  records: {
    title: string;
    subtitle: string;
    export: string;
    import: string;
    stats: {
      sessions: string;
      time: string;
      streak: string;
    };
    details: string;
    empty: {
      desc: string;
      btn: string;
    };
    duration: string;
    types: {
      "saccades": string;
      "near-far": string;
      "convergence": string;
      "session-summary": string;
      "pl": string;
      "perception": string;
      "dichoptic": string;
      "vision-test": string;
    };
  };
}

const en: Dictionary = {
  common: {
    appName: "Eyes Recover",
    nav: {
      training: "Daily Challenge",
      exercises: "Library",
      test: "Vision Test",
      records: "Records",
    },
    footer: {
      disclaimer: "This website does not replace medical advice; consult a doctor if you have symptoms.",
      copyright: "© 2024 Eyes Recover Scientific Training",
    },
    actions: {
      start: "Start",
      stop: "Stop",
      back: "Back",
      save: "Save",
      complete: "Complete",
      confirm: "Confirm",
      cancel: "Cancel",
      next: "Next",
      prev: "Previous",
      close: "Close",
    },
    unit: {
      sec: "s",
      min: "m",
      ms: "ms",
      times: "times",
    },
    timer: {
      phase: { idle: "Idle", work: "Work", rest: "Rest" },
      round: "Round",
      total: "Total",
    },
    notFound: {
      title: "Page Not Found",
      desc: "The page you are looking for does not exist or has been moved.",
    },
  },
  home: {
    hero: {
      title: "Scientific, Evidence-Based Vision Training",
      subtitle: "We provide interactive exercises for digital eye strain, convergence insufficiency, and amblyopia perceptual learning based on RCTs and systematic reviews.",
    },
    cards: {
      daily: {
        title: "🚀 Daily Challenge",
        desc: "Complete a full vision recovery routine in just 5 minutes.\nIncludes saccades, accommodation, and convergence.",
        btn: "Start Today →",
      },
      library: {
        title: "🎯 Exercise Library",
        desc: "Target specific visual functions like near-far focus, convergence/vergence.",
        btn: "Browse Library",
      },
      records: {
        title: "📊 Progress Tracking",
        desc: "View daily completion status and capability assessment data.",
        btn: "View Records",
      },
      test: {
        title: "🧪 Vision Test",
        desc: "Use standard E-chart orientation and screen calibration to get logMAR and approximate Snellen.",
        btn: "Start Test",
      },
    },
    warning: {
      title: "⚠️ Important Notice",
      items: [
        "Myopia control (low-dose atropine, Ortho-K, defocus lenses) requires doctor prescription and follow-up.",
        "Training on this site does not replace formal medical treatment; amblyopia training should be done under professional guidance.",
        "20-20-20 rest helps comfort, but evidence for specific numbers is limited; reasonable rest is more important.",
      ],
    },
  },
  exercises: {
    title: "Interactive Exercises",
    subtitle: "Select an exercise to start training and track your progress.",
    items: {
      nearFar: {
        title: "Near-Far Focus",
        desc: "Relax ciliary muscles and relieve digital eye strain by switching focus between near and far.",
        btn: "Start Training",
      },
      saccades: {
        title: "Saccades",
        desc: "Rapidly move eyes between targets to improve scanning speed, accuracy, and reading efficiency.",
        btn: "Start Training",
      },
      convergence: {
        title: "Convergence/Vergence",
        desc: "Home reinforcement for Convergence Insufficiency (CI) to improve binocular coordination.",
        btn: "Start Training",
      },
      perception: {
        title: "Amblyopia Perception",
        desc: "Use Gabor patches for contrast and orientation discrimination to stimulate visual cortex development.",
        btn: "Start Challenge",
      },
      dichoptic: {
        title: "Dichoptic Training",
        desc: "Red/Cyan glasses required. Strengthens anti-suppression and binocular fusion.",
        btn: "Start Training",
      },
    },
  },
  exercisePages: {
    nearFar: {
      title: "Near-Far Focus",
      desc: "Switch focus between near and far targets (e.g., window or corner). Focus for 2-3 seconds each, repeat for several cycles. Helps relieve eye strain.",
      nearTarget: "Near Target",
      nearInstruction: "Focus on text for 2-3s",
      farTarget: "Far Target",
      farInstruction: "Look at far object for 2-3s",
      warning: "Note: Wear glasses if prescribed. Stop if you feel pain or double vision.",
      note: "Near-Far Focus Training",
    },
    convergence: {
      title: "Convergence/Accommodation (CI)",
      tabs: { training: "Training", assessment: "Assessment (NPC)" },
      guide: "Guide: Keep head still, follow the red dot. Cross eyes when it gets large (close), relax when small (far). Breathe normally.",
      speed: { label: "Speed", slow: "Slow (5s)", medium: "Medium (2.5s)", fast: "Fast (1.6s)" },
      actions: { start: "Start", finish: "Finish & Save", save: "Save", again: "Assess Again" },
      disclaimer: "* Screen simulation only. Use a real object (pen) for best results.",
      assessment: {
        title: "Near Point of Convergence (NPC)",
        stepTitle: "Steps:",
        step1: "1. Hold a pen 40cm from nose.",
        step2: "2. Move pen slowly towards nose, keep focus.",
        step3: "3. Stop when pen blurs or doubles. Measure distance (Break Point).",
        step4: "4. Move pen away until single again. Measure distance (Recovery Point).",
        breakPoint: "Break Point (cm)",
        recoveryPoint: "Recovery Point (cm)",
        placeholder: "e.g. 5",
        saved: "Assessment Saved",
        standards: { title: "Standards:", normal: "Normal: Break < 6cm, Recovery < 10cm.", risk: "Risk: Break > 10cm implies CI risk." },
        error: "Please enter valid numbers",
      },
      note: { training: "Convergence Training", assessment: "NPC Assessment" },
    },
    saccades: {
      title: "Saccades Training",
      desc: "After clicking Start, press Space when red dot appears. Look at the new position quickly.",
      note: "Saccades: {n} times, avg RT {ms}ms",
    },
    perception: {
      note: "Perception complete. Final contrast threshold: {val}%",
      alert: "Training complete!\nScore: {score}\nContrast threshold: {val}%",
    },
    dichoptic: {
      note: "Dichoptic training complete. Score: {score}",
      alert: "Training complete!\nScore: {score}",
    },
  },
  training: {
    title: "Daily Training",
    level: "Level",
    finish: {
      title: "🎉 Training Complete!",
      desc: "You have completed today's full vision recovery routine. Persistence is victory!",
      btn: "View Records",
      completed: "Done ✅",
    },
    modes: {
      saccades: "Saccades",
      "near-far": "Near-Far Focus",
      convergence: "Convergence",
      perception: "Perception",
      dichoptic: "Dichoptic",
    },
  },
  records: {
    title: "Training Records",
    subtitle: "Your Vision Recovery Journey",
    export: "Export Data",
    import: "Import Data",
    stats: {
      sessions: "Sessions",
      time: "Total Time (min)",
      streak: "Streak (days)",
    },
    details: "📜 Detailed Records",
    empty: {
      desc: "No records yet. Start your first training!",
      btn: "Start Training",
    },
    duration: "Duration: {sec}s",
    types: {
      "saccades": "Saccades",
      "near-far": "Near-Far Focus",
      "convergence": "Convergence",
      "session-summary": "Daily Routine",
      "pl": "Perceptual Learning",
      "perception": "Amblyopia Perception",
      "dichoptic": "Dichoptic Training",
      "vision-test": "Vision Test",
    },
  },
  games: {
    common: {
      start: "Start Training",
      progress: "Progress",
      score: "Score",
      time: "Time",
      mute: "Mute",
      unmute: "Unmute",
      finish: "Training Complete",
    },
    nearFar: {
      title: "Level 2: Near-Far Focus",
      goal: "Goal: Improve accommodation flexibility.",
      instruction: "Instruction: Follow the commands to quickly switch focus between near text and a far object (window/corner).",
      near: "Near",
      far: "Far",
      lookNear: "Focus on screen text",
      lookFar: "Look at far distance",
      tts: {
        start: "Start training. Focus on the text on screen.",
        lookNear: "Focus on screen",
        lookFar: "Look far away",
        finish: "Training complete",
      },
    },
    saccades: {
      title: "Level 1: Saccades",
      goal: "Goal: Rapidly capture appearing red dots.",
      instruction: "Instruction: When a red dot appears, look at it immediately and press SPACE. Total {count} times.",
      tts: {
        start: "Start training. Press space when you see a red dot.",
        finish: "Training complete",
      },
    },
    convergence: {
      title: "Level 3: Convergence Tracking",
      goal: "Goal: Strengthen binocular convergence.",
      instruction: "Instruction: Keep head still, follow the red dot. Cross eyes when it gets large/close, relax when it gets small/far.",
      tts: {
        start: "Start training. Follow the ball.",
        finish: "Training complete",
      },
    },
    gabor: {
      title: "Amblyopia Challenge: Gabor Patch",
      goal: "Goal: Improve contrast sensitivity.",
      instruction: "Instruction: Judge the orientation of the stripes (Left / Right). Difficulty adapts to accuracy.",
      contrast: "Contrast",
      left: "Left Tilt ↙️",
      right: "Right Tilt ↘️",
      tts: {
        start: "Start perception training. Judge if stripes tilt left or right.",
        correct: "Correct",
        wrong: "Wrong",
        finish: "Challenge complete",
      },
    },
    dichoptic: {
      title: "Dichoptic Training: Red/Cyan Catch",
      goal: "Goal: Strengthen binocular fusion and anti-suppression.",
      instruction: "Instruction: Wear Red/Cyan glasses (Left Red, Right Cyan). Move the black paddle to catch all falling balls.",
      hint: "Swipe finger or move mouse in canvas area to control paddle",
      tts: {
        start: "Start dichoptic training. Wear glasses and catch falling balls.",
        finish: "Training ended",
        catch: "Ding",
      },
    },
    visionTest: {
      title: "Vision Test",
      intro: {
        title: "Vision Test - Guide",
        desc1: "- Keep about one arm's length (approx 60cm) from screen.",
        desc2: "- Ensure lighting is even and not too dark.",
        desc3: "- Can test monocular (cover one eye) or binocular.",
        btn: "Start Calibration",
        tts: "Welcome to Vision Test. Keep arm's length distance and calibrate screen first.",
      },
      calibration: {
        title: "Screen Calibration",
        desc: "Use a standard credit card. Adjust the slider so the green bar matches the card width (85.6mm).",
        back: "Back",
        confirm: "Confirm",
        tts: "Please use a standard bank card to adjust the calibration bar width to match the card.",
      },
      process: {
        practiceTitle: "Practice ({eye})",
        testTitle: "Test ({eye})",
        desc: "Observe the opening direction of E. Use arrow keys or buttons below.",
        up: "Up",
        down: "Down",
        left: "Left",
        right: "Right",
        ttsPractice: "Start {eye} practice. Cover the other eye. Select direction when you see E.",
        ttsTest: "Start {eye} test. Keep arm's length and focus on the E.",
        ttsSwitch: "Please cover left eye and prepare for right eye practice.",
        ttsPracticeEnd: "Practice finished. Starting test.",
        ttsFinish: "{eye} complete. Showing results.",
      },
      result: {
        leftTitle: "Left Eye Result",
        rightTitle: "Right Eye Result",
        avgSize: "Avg Size",
        logMAR: "logMAR",
        snellen: "Approx Snellen (6m)",
        nextEye: "Start Right Eye Test",
        save: "Save Results",
        leftEye: "Left Eye",
        rightEye: "Right Eye",
        average: "Average",
        testComplete: "Test Complete!",
      },
    },
  },
};

const zh: Dictionary = {
  common: {
    appName: "Eyes Recover",
    nav: {
      training: "每日挑战",
      exercises: "练习库",
      test: "视力测试",
      records: "档案",
    },
    footer: {
      disclaimer: "本网站不替代医疗诊疗；若有症状请及时就医",
      copyright: "© 2024 Eyes Recover Scientific Training",
    },
    actions: {
      start: "开始",
      stop: "停止",
      back: "返回",
      save: "保存",
      complete: "完成",
      confirm: "确认",
      cancel: "取消",
      next: "下一步",
      prev: "上一步",
      close: "关闭",
    },
    unit: {
      sec: "秒",
      min: "分",
      ms: "毫秒",
      times: "次",
    },
    timer: {
      phase: { idle: "未开始", work: "工作", rest: "休息" },
      round: "轮次",
      total: "总时长",
    },
    notFound: {
      title: "页面未找到",
      desc: "页面不存在，或链接已失效。",
    },
  },
  home: {
    hero: {
      title: "科学、循证的视功能训练",
      subtitle: "我们依据随机对照试验与系统综述，提供用于缓解数字眼疲劳、训练集合不足、支持弱视感知学习的交互练习。",
    },
    cards: {
      daily: {
        title: "🚀 每日训练挑战",
        desc: "只需 5 分钟，完成一套完整的视力恢复流程。\n包含眼跳、调节灵敏度与集合训练。",
        btn: "开始今日训练 →",
      },
      library: {
        title: "🎯 单项练习",
        desc: "针对性强化特定视觉功能，如近远聚焦、集合/辐辏等。",
        btn: "浏览练习库",
      },
      records: {
        title: "📊 进度追踪",
        desc: "查看每日训练完成情况与能力评估数据。",
        btn: "查看记录",
      },
      test: {
        title: "🧪 视力测试",
        desc: "使用标准E字方向辨别与屏幕校准，获得 logMAR 与近似 Snellen。",
        btn: "开始测试",
      },
    },
    warning: {
      title: "⚠️ 重要提示",
      items: [
        "近视控制（低剂量阿托品、角膜塑形、散焦镜片/隐形）需医生处方与随访",
        "本网站的训练不用于替代正规医疗；弱视训练建议在专业指导下进行",
        "20-20-20 休息有助舒适，但具体数值证据有限；合理休息更重要",
      ],
    },
  },
  exercises: {
    title: "互动练习",
    subtitle: "选择一种练习开始训练，并记录你的完成情况。",
    items: {
      nearFar: {
        title: "近-远聚焦",
        desc: "通过切换远近焦点来放松睫状肌，缓解调节痉挛与数字眼疲劳。",
        btn: "开始训练",
      },
      saccades: {
        title: "眼跳练习",
        desc: "快速在不同目标间移动视线，提升扫视速度、准确性与阅读效率。",
        btn: "开始训练",
      },
      convergence: {
        title: "集合/辐辏训练",
        desc: "针对集合不足 (CI) 的家庭强化训练，改善双眼协调能力。",
        btn: "开始训练",
      },
      perception: {
        title: "弱视感知训练",
        desc: "利用 Gabor 视标进行对比度与方向辨别训练，刺激视觉皮层发育，提升视敏度。",
        btn: "开始挑战",
      },
      dichoptic: {
        title: "二眼分视训练",
        desc: "红青眼镜双眼分视，强化抗抑制与双眼融合。",
        btn: "开始训练",
      },
    },
  },
  exercisePages: {
    nearFar: {
      title: "近-远聚焦训练",
      desc: "按照提示在屏幕近距离目标与远距离目标（例如窗外或室内远点）之间交替聚焦。每次聚焦 2-3 秒，持续若干循环。该练习旨在缓解长时间近距用眼的调节负荷与不适。",
      nearTarget: "近点目标",
      nearInstruction: "将视线聚焦屏幕上的字样 2-3 秒",
      farTarget: "远点目标",
      farInstruction: "看向室内远处或窗外远点，尽量清晰辨认 2-3 秒",
      warning: "提示：若佩戴框架或隐形眼镜，请按医生处方佩戴；若出现视物重影、眼痛或持续不适，请停止并就医。",
      note: "近-远聚焦训练",
    },
    convergence: {
      title: "集合/调节训练 (CI Management)",
      tabs: { training: "模拟训练", assessment: "量化评估 (NPC)" },
      guide: "训练指南：请保持头部不动，双眼紧盯红点。当红点变大（靠近）时，尽力保持其清晰与单一；当红点变小（远离）时，放松眼睛。配合呼吸节奏。",
      speed: { label: "速度等级", slow: "慢速 (5s/周期)", medium: "中速 (2.5s/周期)", fast: "快速 (1.6s/周期)" },
      actions: { start: "开始训练", finish: "结束并记录", save: "保存记录", again: "再次评估" },
      disclaimer: "* 屏幕模拟仅提供视觉引导，建议结合实物（如笔尖）进行训练效果更佳。",
      assessment: {
        title: "集合近点 (NPC) 测量",
        stepTitle: "操作步骤：",
        step1: "1. 手持一支笔，置于鼻梁前方约 40cm 处。",
        step2: "2. 缓慢将笔移向鼻尖，保持注视笔尖。",
        step3: "3. 当笔尖变模糊或分裂成两个时，停止移动，测量笔尖到鼻梁的距离（破裂点）。",
        step4: "4. 将笔缓慢移远，直到笔尖重新合二为一，测量此时距离（恢复点）。",
        breakPoint: "破裂点 (Break Point) - cm",
        recoveryPoint: "恢复点 (Recovery Point) - cm",
        placeholder: "例如: 5",
        saved: "评估数据已保存",
        standards: { title: "参考标准：", normal: "正常值：破裂点 < 6cm，恢复点 < 10cm。", risk: "若破裂点 > 10cm，可能存在集合不足 (CI) 风险。" },
        error: "请输入完整的数值",
      },
      note: { training: "集合训练（屏幕模拟）", assessment: "集合近点评估 (NPC)" },
    },
    saccades: {
      title: "眼跳练习",
      desc: "按下“开始”后，按空格键，目标将随机跳转位置。尽量快速将目光跳转到新位置并按下空格。",
      note: "眼跳练习：{n} 次，平均反应时 {ms}ms",
    },
    perception: {
      note: "感知训练完成。最终对比度阈值: {val}%",
      alert: "训练完成！\n得分: {score}\n对比度阈值: {val}%",
    },
    dichoptic: {
      note: "分视训练完成。得分: {score}",
      alert: "训练完成！\n得分: {score}",
    },
  },
  training: {
    title: "每日训练",
    level: "关卡",
    finish: {
      title: "🎉 训练完成！",
      desc: "你已经完成了今日的全套视力恢复训练。坚持就是胜利！",
      btn: "查看记录",
      completed: "完成 ✅",
    },
    modes: {
      saccades: "极速眼跳",
      "near-far": "远近切换",
      convergence: "集合追踪",
      perception: "弱视感知",
      dichoptic: "二眼分视",
    },
  },
  records: {
    title: "训练档案",
    subtitle: "您的视力恢复之旅",
    export: "导出数据",
    import: "导入数据",
    stats: {
      sessions: "完成训练 (次)",
      time: "累计时长 (分钟)",
      streak: "连续打卡 (天)",
    },
    details: "📜 详细记录",
    empty: {
      desc: "暂无训练记录，快去开始第一次训练吧！",
      btn: "开始训练",
    },
    duration: "时长: {sec} 秒",
    types: {
      "saccades": "极速眼跳",
      "near-far": "远近切换",
      "convergence": "集合追踪",
      "session-summary": "每日全套训练",
      "pl": "感知学习",
      "perception": "弱视感知训练",
      "dichoptic": "二眼分视训练",
      "vision-test": "视力测试",
    },
  },
  games: {
    common: {
      start: "开始训练",
      progress: "进度",
      score: "得分",
      time: "时间",
      mute: "关闭语音",
      unmute: "开启语音",
      finish: "训练完成",
    },
    nearFar: {
      title: "第二关：远近切换",
      goal: "目标：提升晶状体调节灵敏度。",
      instruction: "操作：跟随指令，在近处文字和远处目标（窗外/墙角）间快速切换焦点。",
      near: "近",
      far: "远",
      lookNear: "盯着屏幕上的字",
      lookFar: "看向窗外或最远处",
      tts: {
        start: "开始训练。请盯着屏幕上的字",
        lookNear: "请盯着屏幕",
        lookFar: "请看向远方",
        finish: "训练完成",
      },
    },
    saccades: {
      title: "第一关：极速眼跳",
      goal: "目标：快速捕捉出现的红点。",
      instruction: "操作：红点出现后，立即注视它并按下 **空格键**。共 {count} 次。",
      tts: {
        start: "开始训练，看到红点请按空格",
        finish: "训练完成",
      },
    },
    convergence: {
      title: "第三关：集合追踪",
      goal: "目标：强化双眼内聚能力。",
      instruction: "操作：头部不动，双眼紧盯红点。红点变大靠近时斗鸡眼，变小远离时放松。",
      tts: {
        start: "开始训练，请紧盯小球",
        finish: "训练完成",
      },
    },
    gabor: {
      title: "弱视感知挑战：Gabor 视标",
      goal: "目标：提升视觉对比度敏感性。",
      instruction: "操作：判断图案中条纹的倾斜方向（向左 / 向右）。难度会随正确率自动调整。",
      contrast: "对比度",
      left: "↙️ 向左倾斜",
      right: "↘️ 向右倾斜",
      tts: {
        start: "开始感知训练。请判断条纹方向：向左倾斜还是向右倾斜。",
        correct: "正确",
        wrong: "错误",
        finish: "挑战完成",
      },
    },
    dichoptic: {
      title: "二眼分视训练：红青接球",
      goal: "目标：强化双眼同时视与抗抑制能力。",
      instruction: "操作：佩戴**红青眼镜**（左红右青），移动黑色挡板接住所有颜色的小球。",
      hint: "在画布区域滑动手指或鼠标移动挡板",
      tts: {
        start: "开始二眼分视训练。请戴上红蓝眼镜，移动挡板接住下落的小球。",
        finish: "训练结束",
        catch: "叮",
      },
    },
    visionTest: {
      title: "视力测试",
      intro: {
        title: "视力测试 - 引导",
        desc1: "- 与屏幕保持约一臂的距离（约 60 厘米）。",
        desc2: "- 保持环境光线均匀且不过暗。",
        desc3: "- 可单眼测试（遮住另一眼）或双眼测试。",
        btn: "开始校准",
        tts: "欢迎进入视力测试。请与屏幕保持一臂距离左右，先完成屏幕校准。",
      },
      calibration: {
        title: "屏幕校准",
        desc: "请拿出一张标准银行卡，拖动下方滑块，使下方绿色条的宽度与银行卡的宽度完全一致（85.6 毫米）。",
        back: "上一步",
        confirm: "完成校准",
        tts: "请拿出一张标准银行卡，调整屏幕上的校准条宽度，与银行卡等宽。",
      },
      process: {
        practiceTitle: "练习阶段（{eye}）",
        testTitle: "正式测试（{eye}）",
        desc: "观察中央字母 E 的开口方向，选择对应方向。可用键盘方向键或下方按钮。",
        up: "上",
        down: "下",
        left: "左",
        right: "右",
        ttsPractice: "先进行{eye}练习。请遮住另一只眼。看到字母E，请用方向键或按钮选择开口方向。",
        ttsTest: "开始{eye}正式测试，请保持一臂距离，专注中央的字母E。",
        ttsSwitch: "请遮住左眼，准备进行右眼练习。",
        ttsPracticeEnd: "练习结束，进入正式测试。",
        ttsFinish: "{eye}完成。页面显示结果。",
      },
      result: {
        leftTitle: "左眼结果",
        rightTitle: "右眼结果",
        avgSize: "平均识别字高",
        logMAR: "logMAR",
        snellen: "近似 Snellen（6m）",
        nextEye: "开始右眼测试",
        save: "保存双眼结果",
        average: "平均",
        testComplete: "测试完成！",
        leftEye: "左眼",
        rightEye: "右眼",
      },
    },
  },
};

export const dictionaries = { en, zh };
