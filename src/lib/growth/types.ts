export const DATA_VERSION = 2;

export type SleepQuality = "" | "poor" | "normal" | "good" | "excellent";
export type TaskType = "english" | "tech" | "work" | "body" | "life" | "longTerm";
export type TaskPriority = "high" | "medium" | "low";
export type TaskStatus = "notStarted" | "inProgress" | "done" | "paused";

export type DailyCheckIn = {
  id: string;
  date: string;
  sleep: SleepQuality;
  energy: 1 | 2 | 3 | 4 | 5;
  mood: 1 | 2 | 3 | 4 | 5;
  englishDone: boolean;
  techDone: boolean;
  bodyDone: boolean;
  minimumGrowthDone: boolean;
  reflection: string;
  tomorrowPriority: string;
  createdAt: string;
  updatedAt: string;
};

export type GrowthTask = {
  id: string;
  title: string;
  type: TaskType;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
};

export type SkillNode = {
  id: string;
  category: string;
  level: number;
  description: string;
  nextAction: string;
  relatedTaskCount: number;
  updatedAt: string;
};

export type RoadmapStage = {
  id: string;
  title: string;
  goal: string;
  keyTasks: string[];
  progress: number;
  risks: string;
  nextAction: string;
  updatedAt: string;
};

export type ReviewEntry = {
  id: string;
  type: "daily" | "weekly" | "monthly";
  date: string;
  fields: Record<string, string | number>;
  createdAt: string;
  updatedAt: string;
};

export type GrowthNote = {
  id: string;
  title: string;
  category: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  pinned: boolean;
};

export type GrowthData = {
  version: typeof DATA_VERSION;
  profile: {
    displayName: string;
  };
  checkIns: DailyCheckIn[];
  tasks: GrowthTask[];
  skills: SkillNode[];
  roadmap: RoadmapStage[];
  reviews: ReviewEntry[];
  notes: GrowthNote[];
  settings: {
    theme: "light" | "dark" | "system";
    createdAt: string;
    updatedAt: string;
    lastExportedAt?: string;
  };
};

export type GrowthDataExport = {
  version: typeof DATA_VERSION;
  exportedAt: string;
  data: GrowthData;
};

export type TaskDraft = Omit<GrowthTask, "id" | "createdAt" | "updatedAt" | "completedAt">;
