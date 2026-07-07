"use client";

import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/os/AppShell";
import { EmptyState } from "@/components/os/EmptyState";
import { LoadingState } from "@/components/os/LoadingState";
import { StatusBadge } from "@/components/os/StatusBadge";
import { useGrowthData } from "@/hooks/useGrowthData";
import { formatChineseDate, toDateKey } from "@/lib/growth/date";
import { createEmptyCheckIn } from "@/lib/growth/defaultData";
import { sleepLabels } from "@/lib/growth/labels";
import type { DailyCheckIn, SleepQuality } from "@/lib/growth/types";

const ratingValues = [1, 2, 3, 4, 5] as const;
const sleepOptions: SleepQuality[] = ["", "poor", "normal", "good", "excellent"];

function RatingInput({
  label,
  value,
  onChange
}: {
  label: string;
  value: 1 | 2 | 3 | 4 | 5;
  onChange: (value: 1 | 2 | 3 | 4 | 5) => void;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label className="text-sm font-semibold text-[color:var(--ink)]">{label}</label>
        <span className="text-sm text-[color:var(--muted)]">{value}/5</span>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {ratingValues.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            className={`rounded-lg border px-3 py-3 text-sm font-semibold transition ${
              item === value
                ? "border-[color:var(--forest)] bg-[color:var(--forest)] text-white"
                : "border-[color:var(--line)] bg-white text-[color:var(--muted)]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

function CheckItem({
  label,
  checked,
  onChange
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between rounded-lg border border-[color:var(--line)] bg-white px-4 py-4">
      <span className="text-sm font-medium text-[color:var(--ink)]">{label}</span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-5 w-5 accent-[color:var(--forest)]"
      />
    </label>
  );
}

export function CheckInPage() {
  const growth = useGrowthData();
  const today = toDateKey();
  const [selectedDate, setSelectedDate] = useState(today);
  const [draft, setDraft] = useState<DailyCheckIn>(() => createEmptyCheckIn(today));
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!growth.isReady) {
      return;
    }

    setDraft(growth.createCheckInForDate(selectedDate));
    setSaved(false);
  }, [growth, selectedDate]);

  const history = useMemo(
    () => [...growth.data.checkIns].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 30),
    [growth.data.checkIns]
  );

  if (growth.state === "loading") {
    return (
      <AppShell title="每日打卡" subtitle="正在读取本地记录">
        <LoadingState />
      </AppShell>
    );
  }

  if (growth.state === "error") {
    return (
      <AppShell title="每日打卡" subtitle="本地数据暂时不可用">
        <EmptyState title="读取失败" description={growth.error} />
      </AppShell>
    );
  }

  return (
    <AppShell title="每日打卡" subtitle={`${formatChineseDate(selectedDate)} · 每天一条主记录，可随时编辑`}>
      <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <form
          className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm"
          onSubmit={(event) => {
            event.preventDefault();
            growth.upsertCheckIn(draft);
            setSaved(true);
          }}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-[color:var(--ink)]">今日记录</h2>
              <p className="mt-1 text-sm text-[color:var(--muted)]">
                记录状态不是审判自己，是给明天留下线索。
              </p>
            </div>
            <input
              type="date"
              value={selectedDate}
              onChange={(event) => setSelectedDate(event.target.value || today)}
              className="rounded-lg border border-[color:var(--line)] bg-white px-3 py-3 text-sm text-[color:var(--ink)]"
            />
          </div>

          <div className="mt-6 grid gap-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[color:var(--ink)]">
                睡眠情况
              </label>
              <select
                value={draft.sleep}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, sleep: event.target.value as SleepQuality }))
                }
                className="w-full rounded-lg border border-[color:var(--line)] bg-white px-4 py-3 text-sm text-[color:var(--ink)]"
              >
                {sleepOptions.map((option) => (
                  <option key={option || "empty"} value={option}>
                    {sleepLabels[option]}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <RatingInput
                label="精力状态"
                value={draft.energy}
                onChange={(energy) => setDraft((current) => ({ ...current, energy }))}
              />
              <RatingInput
                label="情绪状态"
                value={draft.mood}
                onChange={(mood) => setDraft((current) => ({ ...current, mood }))}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <CheckItem
                label="英语学习已完成"
                checked={draft.englishDone}
                onChange={(englishDone) => setDraft((current) => ({ ...current, englishDone }))}
              />
              <CheckItem
                label="技术学习已完成"
                checked={draft.techDone}
                onChange={(techDone) => setDraft((current) => ({ ...current, techDone }))}
              />
              <CheckItem
                label="身体维护已完成"
                checked={draft.bodyDone}
                onChange={(bodyDone) => setDraft((current) => ({ ...current, bodyDone }))}
              />
              <CheckItem
                label="最低成长任务已完成"
                checked={draft.minimumGrowthDone}
                onChange={(minimumGrowthDone) =>
                  setDraft((current) => ({ ...current, minimumGrowthDone }))
                }
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[color:var(--ink)]">
                今日一句复盘
              </label>
              <textarea
                value={draft.reflection}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, reflection: event.target.value }))
                }
                rows={4}
                placeholder="今天最值得记住的一句话。"
                className="w-full resize-none rounded-lg border border-[color:var(--line)] bg-white px-4 py-3 text-sm leading-7 text-[color:var(--ink)] outline-none transition focus:border-[color:var(--forest)]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[color:var(--ink)]">
                明天最重要的一件事
              </label>
              <textarea
                value={draft.tomorrowPriority}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, tomorrowPriority: event.target.value }))
                }
                rows={3}
                placeholder="只写一件，越具体越好。"
                className="w-full resize-none rounded-lg border border-[color:var(--line)] bg-white px-4 py-3 text-sm leading-7 text-[color:var(--ink)] outline-none transition focus:border-[color:var(--forest)]"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="rounded-lg bg-[color:var(--ink)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[color:var(--forest)]"
              >
                保存打卡
              </button>
              {saved ? <StatusBadge tone="success">已保存到本地</StatusBadge> : null}
            </div>
          </div>
        </form>

        <aside className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-[color:var(--ink)]">历史记录</h2>
              <p className="mt-1 text-sm text-[color:var(--muted)]">最近 30 条打卡记录。</p>
            </div>
            <StatusBadge tone="muted">{history.length} 条</StatusBadge>
          </div>

          <div className="mt-5 grid gap-3">
            {history.length ? (
              history.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setSelectedDate(item.date)}
                  className={`rounded-lg border p-4 text-left transition ${
                    selectedDate === item.date
                      ? "border-[color:var(--forest)] bg-[rgba(24,63,54,0.06)]"
                      : "border-[color:var(--line)] bg-white hover:bg-[color:var(--surface)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-[color:var(--ink)]">{item.date}</span>
                    <span className="text-xs text-[color:var(--muted)]">
                      精力 {item.energy}/5 · 情绪 {item.mood}/5
                    </span>
                  </div>
                  {item.reflection ? (
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-[color:var(--muted)]">
                      {item.reflection}
                    </p>
                  ) : null}
                </button>
              ))
            ) : (
              <EmptyState
                title="还没有历史记录"
                description="完成第一次打卡后，这里会自动显示过去的状态和复盘。"
              />
            )}
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
