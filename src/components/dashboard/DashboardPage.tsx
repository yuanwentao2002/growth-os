"use client";

import Link from "next/link";
import { EmptyState } from "@/components/os/EmptyState";
import { AppShell } from "@/components/os/AppShell";
import { LoadingState } from "@/components/os/LoadingState";
import { ProgressBar } from "@/components/os/ProgressBar";
import { StatusBadge } from "@/components/os/StatusBadge";
import { TaskCard } from "@/components/tasks/TaskCard";
import { useGrowthData } from "@/hooks/useGrowthData";
import { formatChineseDate, toDateKey } from "@/lib/growth/date";
import {
  getCheckInByDate,
  getDashboardMetrics,
  getTaskForType,
  getTodayTopTasks
} from "@/lib/growth/metrics";
import { taskTypeLabels } from "@/lib/growth/labels";
import type { TaskType } from "@/lib/growth/types";

const focusTypes: Array<{ type: TaskType; title: string; description: string }> = [
  { type: "english", title: "今日英语任务", description: "语言是未来流动性的基础。" },
  { type: "tech", title: "今日技术任务", description: "保持技术肌肉的每日张力。" },
  { type: "body", title: "今日身体维护", description: "身体稳定，执行才稳定。" }
];

function getBackupStatus(lastExportedAt?: string) {
  if (!lastExportedAt) {
    return {
      label: "未备份",
      detail: "建议今天导出一次",
      tone: "warning" as const
    };
  }

  const days = Math.floor((Date.now() - new Date(lastExportedAt).getTime()) / 86400000);

  if (days <= 7) {
    return {
      label: "已备份",
      detail: `${days || 0} 天前`,
      tone: "success" as const
    };
  }

  return {
    label: "需备份",
    detail: `${days} 天前`,
    tone: "warning" as const
  };
}

function HabitItem({ label, done }: { label: string; done: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-[color:var(--line)] bg-white/74 px-4 py-3">
      <span className="text-sm font-medium text-[color:var(--ink)]">{label}</span>
      <StatusBadge tone={done ? "success" : "muted"}>{done ? "完成" : "未完成"}</StatusBadge>
    </div>
  );
}

function TrendOverview({
  trend
}: {
  trend: ReturnType<typeof getDashboardMetrics>["trend"];
}) {
  return (
    <div className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-[color:var(--ink)]">最近 7 天趋势</h2>
          <p className="mt-1 text-sm text-[color:var(--muted)]">按每日四项核心动作计算。</p>
        </div>
        <StatusBadge tone="muted">7 天</StatusBadge>
      </div>
      <div className="mt-6 grid grid-cols-7 items-end gap-2">
        {trend.map((day) => (
          <div key={day.date} className="flex flex-col items-center gap-2">
            <div className="flex h-28 w-full max-w-10 items-end rounded-lg bg-[color:var(--surface)] p-1">
              <div
                className={`w-full rounded-md transition-all ${
                  day.checkedIn ? "bg-[color:var(--forest)]" : "bg-[rgba(17,24,39,0.12)]"
                }`}
                style={{ height: `${Math.max(day.score, day.checkedIn ? 8 : 4)}%` }}
              />
            </div>
            <span className="text-xs text-[color:var(--muted)]">{day.date.slice(5)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DashboardPage() {
  const growth = useGrowthData();
  const today = toDateKey();

  if (growth.state === "loading") {
    return (
      <AppShell title="今日控制台" subtitle="正在读取你的本地成长数据">
        <LoadingState />
      </AppShell>
    );
  }

  if (growth.state === "error") {
    return (
      <AppShell title="今日控制台" subtitle="本地数据暂时不可用">
        <EmptyState title="读取失败" description={growth.error} />
      </AppShell>
    );
  }

  const checkIn = getCheckInByDate(growth.data, today);
  const metrics = getDashboardMetrics(growth.data);
  const topTasks = getTodayTopTasks(growth.data.tasks, today);
  const completedToday = Boolean(checkIn);
  const latestReview = growth.data.reviews[0];
  const latestNote = [...growth.data.notes].sort(
    (a, b) => Number(b.pinned) - Number(a.pinned) || b.createdAt.localeCompare(a.createdAt)
  )[0];
  const backupStatus = getBackupStatus(growth.data.settings.lastExportedAt);

  return (
    <AppShell
      title={`${growth.data.profile.displayName}的今日控制台`}
      subtitle={`${formatChineseDate(today)} · 本地数据只保存在这台设备`}
    >
      <div className="grid gap-5">
        <section className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <StatusBadge tone={completedToday ? "success" : "warning"}>
                {completedToday ? "今日已打卡" : "今日未打卡"}
              </StatusBadge>
              <h2 className="mt-5 text-balance text-3xl font-semibold text-[color:var(--ink)] sm:text-4xl">
                从 0 开始也很好，今天只推进最重要的事。
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[color:var(--muted)]">
                这里是你每天使用的个人成长系统：状态、任务、打卡、趋势都会从这台设备的真实记录自动更新。
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/check-in"
                className="rounded-lg bg-[color:var(--ink)] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[color:var(--forest)]"
              >
                {completedToday ? "编辑今日复盘" : "开始今日打卡"}
              </Link>
              <Link
                href="/tasks"
                className="rounded-lg border border-[color:var(--line)] px-5 py-3 text-center text-sm font-semibold text-[color:var(--ink)] transition hover:border-[color:var(--forest)] hover:text-[color:var(--forest)]"
              >
                管理今日任务
              </Link>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-[color:var(--line)] bg-white p-5 shadow-sm">
            <p className="text-sm text-[color:var(--muted)]">连续打卡</p>
            <p className="mt-3 text-3xl font-semibold text-[color:var(--ink)]">
              {metrics.streak} 天
            </p>
          </div>
          <div className="rounded-lg border border-[color:var(--line)] bg-white p-5 shadow-sm">
            <p className="text-sm text-[color:var(--muted)]">本周完成率</p>
            <p className="mt-3 text-3xl font-semibold text-[color:var(--ink)]">
              {metrics.weeklyCompletionRate}%
            </p>
            <div className="mt-4">
              <ProgressBar value={metrics.weeklyCompletionRate} />
            </div>
          </div>
          <div className="rounded-lg border border-[color:var(--line)] bg-white p-5 shadow-sm">
            <p className="text-sm text-[color:var(--muted)]">当前成长等级</p>
            <p className="mt-3 text-3xl font-semibold text-[color:var(--ink)]">
              Lv.{metrics.growthLevel.level}
            </p>
            <p className="mt-2 text-sm text-[color:var(--muted)]">
              {metrics.growthLevel.title}
            </p>
          </div>
          <div className="rounded-lg border border-[color:var(--line)] bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm text-[color:var(--muted)]">数据备份</p>
              <StatusBadge tone={backupStatus.tone}>{backupStatus.label}</StatusBadge>
            </div>
            <p className="mt-3 text-2xl font-semibold text-[color:var(--ink)]">
              {backupStatus.detail}
            </p>
            <Link href="/data" className="mt-3 inline-flex text-sm font-semibold text-[color:var(--forest)]">
              管理备份
            </Link>
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-[color:var(--ink)]">今日状态</h2>
                <p className="mt-1 text-sm text-[color:var(--muted)]">睡眠、精力、情绪与核心习惯。</p>
              </div>
              <StatusBadge tone={completedToday ? "success" : "muted"}>
                {completedToday ? "已记录" : "待记录"}
              </StatusBadge>
            </div>
            <div className="mt-5 grid gap-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg bg-[color:var(--surface)] p-4">
                  <p className="text-xs text-[color:var(--muted)]">精力</p>
                  <p className="mt-2 text-2xl font-semibold text-[color:var(--ink)]">
                    {checkIn ? `${checkIn.energy}/5` : "未记录"}
                  </p>
                </div>
                <div className="rounded-lg bg-[color:var(--surface)] p-4">
                  <p className="text-xs text-[color:var(--muted)]">情绪</p>
                  <p className="mt-2 text-2xl font-semibold text-[color:var(--ink)]">
                    {checkIn ? `${checkIn.mood}/5` : "未记录"}
                  </p>
                </div>
              </div>
              <HabitItem label="英语学习" done={Boolean(checkIn?.englishDone)} />
              <HabitItem label="技术学习" done={Boolean(checkIn?.techDone)} />
              <HabitItem label="身体维护" done={Boolean(checkIn?.bodyDone)} />
              <HabitItem label="最低成长任务" done={Boolean(checkIn?.minimumGrowthDone)} />
            </div>
          </div>

          <div className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-[color:var(--ink)]">今日核心任务</h2>
                <p className="mt-1 text-sm text-[color:var(--muted)]">自动选出最值得推进的 3 个任务。</p>
              </div>
              <Link href="/tasks" className="text-sm font-semibold text-[color:var(--forest)]">
                全部任务
              </Link>
            </div>
            <div className="mt-5 grid gap-3">
              {topTasks.length ? (
                topTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    compact
                    onStatusChange={(taskId, status) => growth.updateTask(taskId, { status })}
                  />
                ))
              ) : (
                <EmptyState
                  title="今天还没有核心任务"
                  description="添加 1-3 个明确的小任务，让 Dashboard 每天都有抓手。"
                  action={
                    <Link
                      href="/tasks"
                      className="inline-flex rounded-lg bg-[color:var(--forest)] px-4 py-2 text-sm font-semibold text-white"
                    >
                      添加任务
                    </Link>
                  }
                />
              )}
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {focusTypes.map((item) => {
            const task = getTaskForType(growth.data.tasks, item.type);
            const done =
              item.type === "english"
                ? checkIn?.englishDone
                : item.type === "tech"
                  ? checkIn?.techDone
                  : checkIn?.bodyDone;

            return (
              <div key={item.type} className="rounded-lg border border-[color:var(--line)] bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-base font-semibold text-[color:var(--ink)]">{item.title}</h2>
                  <StatusBadge tone={done ? "success" : "muted"}>{done ? "完成" : "待完成"}</StatusBadge>
                </div>
                <p className="mt-3 text-sm leading-6 text-[color:var(--muted)]">{item.description}</p>
                <div className="mt-4 rounded-lg bg-[color:var(--surface)] p-4">
                  <p className="text-xs font-semibold text-[color:var(--brass)]">
                    {taskTypeLabels[item.type]}
                  </p>
                  <p className="mt-2 text-sm font-medium text-[color:var(--ink)]">
                    {task ? task.title : "暂无对应任务"}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        <TrendOverview trend={metrics.trend} />

        <section className="grid gap-5 lg:grid-cols-3">
          <div className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm lg:col-span-1">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-[color:var(--ink)]">明日重点</h2>
                <p className="mt-1 text-sm text-[color:var(--muted)]">来自最近一次每日打卡。</p>
              </div>
              <StatusBadge tone={checkIn?.tomorrowPriority ? "success" : "muted"}>
                {checkIn?.tomorrowPriority ? "已写" : "待写"}
              </StatusBadge>
            </div>
            <p className="mt-5 text-sm leading-7 text-[color:var(--muted)]">
              {checkIn?.tomorrowPriority || "完成今日打卡后，这里会显示你给明天留下的最重要行动。"}
            </p>
          </div>

          <div className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm lg:col-span-1">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-[color:var(--ink)]">最近复盘</h2>
                <p className="mt-1 text-sm text-[color:var(--muted)]">把经验重新拉回视野。</p>
              </div>
              <Link href="/review" className="text-sm font-semibold text-[color:var(--forest)]">
                去复盘
              </Link>
            </div>
            <p className="mt-5 line-clamp-4 text-sm leading-7 text-[color:var(--muted)]">
              {latestReview
                ? String(Object.values(latestReview.fields).find(Boolean) || "这条复盘还没有内容。")
                : "还没有复盘记录。今天结束前写 3 分钟，明天会轻很多。"}
            </p>
          </div>

          <div className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm lg:col-span-1">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-[color:var(--ink)]">最近日志</h2>
                <p className="mt-1 text-sm text-[color:var(--muted)]">沉淀想法和学习线索。</p>
              </div>
              <Link href="/notes" className="text-sm font-semibold text-[color:var(--forest)]">
                写日志
              </Link>
            </div>
            <div className="mt-5">
              <p className="text-sm font-semibold text-[color:var(--ink)]">
                {latestNote?.title || "暂无日志"}
              </p>
              <p className="mt-2 line-clamp-3 text-sm leading-7 text-[color:var(--muted)]">
                {latestNote?.content || "记录一个今天冒出来的判断、问题或想法。"}
              </p>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
