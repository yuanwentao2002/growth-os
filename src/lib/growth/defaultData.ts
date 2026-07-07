import {
  DATA_VERSION,
  type DailyCheckIn,
  type GrowthData,
  type RoadmapStage,
  type SkillNode,
  type SleepQuality
} from "./types";
import { createId, getNowIso, toDateKey } from "./date";

export function createEmptyCheckIn(date = toDateKey()): DailyCheckIn {
  const now = getNowIso();

  return {
    id: createId("checkin"),
    date,
    sleep: "" satisfies SleepQuality,
    energy: 3,
    mood: 3,
    englishDone: false,
    techDone: false,
    bodyDone: false,
    minimumGrowthDone: false,
    reflection: "",
    tomorrowPriority: "",
    createdAt: now,
    updatedAt: now
  };
}

export function createDefaultGrowthData(): GrowthData {
  const now = getNowIso();

  return {
    version: DATA_VERSION,
    profile: {
      displayName: "苑文韬"
    },
    checkIns: [],
    tasks: [],
    skills: createDefaultSkills(now),
    roadmap: createDefaultRoadmap(now),
    reviews: [],
    notes: [],
    settings: {
      theme: "light",
      createdAt: now,
      updatedAt: now
    }
  };
}

export function createDefaultSkills(updatedAt = getNowIso()): SkillNode[] {
  return [
    {
      id: "skill_english",
      category: "英语",
      level: 0,
      description: "从今天开始建立稳定输入和输出习惯，优先恢复听力、表达和基础词汇。",
      nextAction: "完成一次 20-30 分钟英语输入，并记录一句英文复盘。",
      relatedTaskCount: 0,
      updatedAt
    },
    {
      id: "skill_programming",
      category: "编程",
      level: 0,
      description: "从基本功重新出发，围绕前端、工程化和后端基础积累作品。",
      nextAction: "完成一个小代码任务，并记录今天理解的一个技术点。",
      relatedTaskCount: 0,
      updatedAt
    },
    {
      id: "skill_ai",
      category: "AI / 大模型",
      level: 0,
      description: "把 AI 工具逐步用于学习、编程、写作、规划和个人效率系统。",
      nextAction: "记录一个今天真正帮到自己的 AI 使用场景。",
      relatedTaskCount: 0,
      updatedAt
    },
    {
      id: "skill_product",
      category: "产品思维",
      level: 0,
      description: "从真实使用场景出发，理解需求、优先级和可持续迭代。",
      nextAction: "观察自己今天打开 Growth OS 时最需要的一个功能。",
      relatedTaskCount: 0,
      updatedAt
    },
    {
      id: "skill_body",
      category: "健身与身体",
      level: 0,
      description: "从低门槛身体维护开始，用睡眠、恢复和训练支撑执行力。",
      nextAction: "完成一次散步、拉伸、力量训练或早睡准备。",
      relatedTaskCount: 0,
      updatedAt
    },
    {
      id: "skill_career",
      category: "职业发展",
      level: 0,
      description: "重新建立职业方向、作品证据和表达能力。",
      nextAction: "写下一条当前职业方向上的真实问题。",
      relatedTaskCount: 0,
      updatedAt
    },
    {
      id: "skill_overseas",
      category: "出国准备",
      level: 0,
      description: "从信息收集开始，长期准备语言、资金、申请材料和目标项目。",
      nextAction: "记录一个海外硕士/工作机会相关的问题或信息来源。",
      relatedTaskCount: 0,
      updatedAt
    }
  ];
}

export function createDefaultRoadmap(updatedAt = getNowIso()): RoadmapStage[] {
  return [
    {
      id: "roadmap_current",
      title: "当前阶段",
      goal: "稳定工作 + 积累现金流 + 恢复技术能力",
      keyTasks: ["维持工作稳定", "建立每月储蓄纪律", "恢复编码节奏", "完成每日最低成长任务"],
      progress: 0,
      risks: "节奏不稳、精力波动、任务过大导致中断。",
      nextAction: "把每天最小成长任务控制在 30-60 分钟内。",
      updatedAt
    },
    {
      id: "roadmap_next",
      title: "下一阶段",
      goal: "英语能力提升 + AI/编程项目积累",
      keyTasks: ["建立英语输入输出系统", "完成 2-3 个 AI/编程项目", "整理公开作品集"],
      progress: 0,
      risks: "只学习不输出，或项目范围过大。",
      nextAction: "选择一个 2 周内能完成的小项目作为作品集起点。",
      updatedAt
    },
    {
      id: "roadmap_mid",
      title: "中期阶段",
      goal: "申请海外硕士 / 海外工作机会准备",
      keyTasks: ["研究目标项目", "准备语言成绩", "完善简历和作品集", "规划资金"],
      progress: 0,
      risks: "信息收集太散，时间线不清晰。",
      nextAction: "列出 5 个目标项目或机会，并记录要求。",
      updatedAt
    },
    {
      id: "roadmap_long",
      title: "长期阶段",
      goal: "进入更高端的 AI / 大模型工程方向",
      keyTasks: ["深化工程能力", "积累 AI 项目经验", "建立国际化沟通能力", "形成长期专业定位"],
      progress: 0,
      risks: "方向过宽，缺少持续的专业证据。",
      nextAction: "选择一个 AI 工程细分方向，持续积累作品和笔记。",
      updatedAt
    }
  ];
}
