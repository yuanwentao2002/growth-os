"use client";

import { AppShell } from "@/components/os/AppShell";
import { EmptyState } from "@/components/os/EmptyState";
import { LoadingState } from "@/components/os/LoadingState";
import { ProgressBar } from "@/components/os/ProgressBar";
import { StatusBadge } from "@/components/os/StatusBadge";
import { useGrowthData } from "@/hooks/useGrowthData";
import { getLastNDays } from "@/lib/growth/date";
import { getLongestStreak, getSevenDayTrend } from "@/lib/growth/metrics";

export function StatsPage() {
  const growth = useGrowthData();

  if (growth.state === "loading") {
    return (
      <AppShell title="数据统计" subtitle="正在读取本地统计">
        <LoadingState />
      </AppShell>
    );
  }

  const last30Days = getLastNDays(30);
  const checkInMap = new Map(growth.data.checkIns.map((item) => [item.date, item]));
  const recent30 = last30Days.map((date) => checkInMap.get(date));
  const completedDays = recent30.filter(Boolean).length;
  const completionRate = Math.round((completedDays / 30) * 100);
  const englishCount = growth.data.checkIns.filter((item) => item.englishDone).length;
  const techCount = growth.data.checkIns.filter((item) => item.techDone).length;
  const bodyCount = growth.data.checkIns.filter((item) => item.bodyDone).length;
  const trend = getSevenDayTrend(growth.data);
  const longestStreak = getLongestStreak(growth.data.checkIns);

  return (
    <AppShell title="数据统计" subtitle="看趋势，不用情绪判断自己">
      <div className="grid gap-5">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-[color:var(--line)] bg-white p-5 shadow-sm">
            <p className="text-sm text-[color:var(--muted)]">最近 30 天完成率</p>
            <p className="mt-3 text-3xl font-semibold text-[color:var(--ink)]">{completionRate}%</p>
            <div className="mt-4"><ProgressBar value={completionRate} /></div>
          </div>
          <div className="rounded-lg border border-[color:var(--line)] bg-white p-5 shadow-sm">
            <p className="text-sm text-[color:var(--muted)]">英语完成次数</p>
            <p className="mt-3 text-3xl font-semibold text-[color:var(--ink)]">{englishCount}</p>
          </div>
          <div className="rounded-lg border border-[color:var(--line)] bg-white p-5 shadow-sm">
            <p className="text-sm text-[color:var(--muted)]">技术完成次数</p>
            <p className="mt-3 text-3xl font-semibold text-[color:var(--ink)]">{techCount}</p>
          </div>
          <div className="rounded-lg border border-[color:var(--line)] bg-white p-5 shadow-sm">
            <p className="text-sm text-[color:var(--muted)]">最长连续打卡</p>
            <p className="mt-3 text-3xl font-semibold text-[color:var(--ink)]">{longestStreak} 天</p>
          </div>
        </section>

        <section className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-[color:var(--ink)]">最近 7 天打卡情况</h2>
              <p className="mt-1 text-sm text-[color:var(--muted)]">高度代表完成率，颜色代表是否打卡。</p>
            </div>
            <StatusBadge tone="muted">轻量图表</StatusBadge>
          </div>
          <div className="mt-6 grid grid-cols-7 items-end gap-2">
            {trend.map((day) => (
              <div key={day.date} className="flex flex-col items-center gap-2">
                <div className="flex h-32 w-full max-w-12 items-end rounded-lg bg-[color:var(--surface)] p-1">
                  <div
                    className={`w-full rounded-md ${day.checkedIn ? "bg-[color:var(--forest)]" : "bg-[rgba(17,24,39,0.12)]"}`}
                    style={{ height: `${Math.max(day.score, day.checkedIn ? 8 : 4)}%` }}
                  />
                </div>
                <span className="text-xs text-[color:var(--muted)]">{day.date.slice(5)}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-[color:var(--ink)]">情绪 / 精力趋势</h2>
            <div className="mt-5 grid gap-3">
              {trend.map((day) => (
                <div key={day.date} className="grid grid-cols-[72px_1fr] items-center gap-3">
                  <span className="text-xs text-[color:var(--muted)]">{day.date.slice(5)}</span>
                  <div className="grid gap-2">
                    <ProgressBar value={day.energy * 20} label={`精力 ${day.energy || "-"}/5`} />
                    <ProgressBar value={day.mood * 20} label={`情绪 ${day.mood || "-"}/5`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-[color:var(--ink)]">身体维护完成次数</h2>
            <p className="mt-4 text-5xl font-semibold text-[color:var(--ink)]">{bodyCount}</p>
            <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">
              这个数字不追求漂亮，追求持续。身体维护是长期执行力的底盘。
            </p>
          </div>
        </section>

        {!growth.data.checkIns.length ? (
          <EmptyState title="还没有足够数据" description="完成几次打卡后，统计页会开始显示更真实的趋势。" />
        ) : null}
      </div>
    </AppShell>
  );
}
