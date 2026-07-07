import { addDays, getLastNDays, isThisWeek, toDateKey } from "./date";
import type { DailyCheckIn, GrowthData, GrowthTask, TaskType } from "./types";

function getCheckInScore(checkIn?: DailyCheckIn) {
  if (!checkIn) {
    return 0;
  }

  const checks = [
    checkIn.englishDone,
    checkIn.techDone,
    checkIn.bodyDone,
    checkIn.minimumGrowthDone
  ];

  return checks.filter(Boolean).length / checks.length;
}

export function getCheckInByDate(data: GrowthData, dateKey = toDateKey()) {
  return data.checkIns.find((item) => item.date === dateKey);
}

export function getStreak(checkIns: DailyCheckIn[], today = toDateKey()) {
  const dates = new Set(checkIns.map((item) => item.date));
  let cursor = today;
  let streak = 0;

  while (dates.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }

  return streak;
}

export function getLongestStreak(checkIns: DailyCheckIn[]) {
  const dates = Array.from(new Set(checkIns.map((item) => item.date))).sort();
  let longest = 0;
  let current = 0;
  let previous = "";

  for (const date of dates) {
    current = previous && addDays(previous, 1) === date ? current + 1 : 1;
    longest = Math.max(longest, current);
    previous = date;
  }

  return longest;
}

export function getWeeklyCompletionRate(checkIns: DailyCheckIn[]) {
  const thisWeek = checkIns.filter((item) => isThisWeek(item.date));

  if (!thisWeek.length) {
    return 0;
  }

  const total = thisWeek.reduce((sum, item) => sum + getCheckInScore(item), 0);

  return Math.round((total / thisWeek.length) * 100);
}

export function getSevenDayTrend(data: GrowthData) {
  const days = getLastNDays(7);

  return days.map((date) => {
    const checkIn = getCheckInByDate(data, date);

    return {
      date,
      score: Math.round(getCheckInScore(checkIn) * 100),
      checkedIn: Boolean(checkIn),
      energy: checkIn?.energy ?? 0,
      mood: checkIn?.mood ?? 0
    };
  });
}

export function getGrowthLevel(data: GrowthData) {
  const completedTasks = data.tasks.filter((task) => task.status === "done").length;
  const score = data.checkIns.length * 8 + completedTasks * 5 + getStreak(data.checkIns) * 4;
  const level = Math.floor(score / 40);

  return {
    level,
    title: level === 0 ? "从零开始" : level < 3 ? "重启阶段" : level < 6 ? "稳定积累" : "长期复利"
  };
}

export function getTodayTopTasks(tasks: GrowthTask[], today = toDateKey()) {
  const priorityWeight = {
    high: 3,
    medium: 2,
    low: 1
  };

  const statusWeight = {
    inProgress: 3,
    notStarted: 2,
    paused: 1,
    done: 0
  };

  return tasks
    .filter((task) => task.status !== "done")
    .sort((a, b) => {
      const dueA = a.dueDate && a.dueDate <= today ? 4 : 0;
      const dueB = b.dueDate && b.dueDate <= today ? 4 : 0;
      const scoreA = dueA + priorityWeight[a.priority] + statusWeight[a.status];
      const scoreB = dueB + priorityWeight[b.priority] + statusWeight[b.status];

      return scoreB - scoreA || a.createdAt.localeCompare(b.createdAt);
    })
    .slice(0, 3);
}

export function getTaskForType(tasks: GrowthTask[], type: TaskType) {
  return getTodayTopTasks(tasks.filter((task) => task.type === type), toDateKey())[0];
}

export function getDashboardMetrics(data: GrowthData) {
  return {
    streak: getStreak(data.checkIns),
    weeklyCompletionRate: getWeeklyCompletionRate(data.checkIns),
    growthLevel: getGrowthLevel(data),
    trend: getSevenDayTrend(data),
    longestStreak: getLongestStreak(data.checkIns)
  };
}
