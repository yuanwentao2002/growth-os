import type { SleepQuality, TaskPriority, TaskStatus, TaskType } from "./types";

export const sleepLabels: Record<SleepQuality, string> = {
  "": "未记录",
  poor: "较差",
  normal: "一般",
  good: "良好",
  excellent: "很好"
};

export const taskTypeLabels: Record<TaskType, string> = {
  english: "英语",
  tech: "技术",
  work: "工作",
  body: "身体",
  life: "生活",
  longTerm: "长期规划"
};

export const taskPriorityLabels: Record<TaskPriority, string> = {
  high: "高",
  medium: "中",
  low: "低"
};

export const taskStatusLabels: Record<TaskStatus, string> = {
  notStarted: "未开始",
  inProgress: "进行中",
  done: "已完成",
  paused: "暂停"
};

export const taskTypeOptions = Object.entries(taskTypeLabels).map(([value, label]) => ({
  value: value as TaskType,
  label
}));

export const taskStatusOptions = Object.entries(taskStatusLabels).map(([value, label]) => ({
  value: value as TaskStatus,
  label
}));

export const taskPriorityOptions = Object.entries(taskPriorityLabels).map(([value, label]) => ({
  value: value as TaskPriority,
  label
}));
