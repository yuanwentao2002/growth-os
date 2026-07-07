"use client";

import { useMemo, useState, useEffect } from "react";
import { AppShell } from "@/components/os/AppShell";
import { EmptyState } from "@/components/os/EmptyState";
import { LoadingState } from "@/components/os/LoadingState";
import { StatusBadge } from "@/components/os/StatusBadge";
import { useGrowthData } from "@/hooks/useGrowthData";
import { toDateKey } from "@/lib/growth/date";
import type { ReviewEntry } from "@/lib/growth/types";

type ReviewType = ReviewEntry["type"];

const reviewLabels: Record<ReviewType, string> = {
  daily: "每日复盘",
  weekly: "每周复盘",
  monthly: "每月复盘"
};

const fieldConfigs: Record<ReviewType, Array<{ key: string; label: string; type?: "number" }>> = {
  daily: [
    { key: "completed", label: "今天完成了什么" },
    { key: "wasted", label: "今天浪费了什么" },
    { key: "valuableAction", label: "今天最有价值的动作" },
    { key: "avoidTomorrow", label: "明天要避免什么" },
    { key: "tomorrowPriority", label: "明天最重要的一件事" }
  ],
  weekly: [
    { key: "completionRate", label: "本周完成率", type: "number" },
    { key: "englishProgress", label: "英语进展" },
    { key: "techProgress", label: "技术进展" },
    { key: "bodyStatus", label: "身体状态" },
    { key: "workStatus", label: "工作状态" },
    { key: "biggestProblem", label: "最大问题" },
    { key: "nextWeekFocus", label: "下周重点" }
  ],
  monthly: [
    { key: "wins", label: "这个月最重要的收获" },
    { key: "problems", label: "这个月最大的消耗" },
    { key: "systemUpgrade", label: "需要升级的系统" },
    { key: "nextMonthFocus", label: "下个月重点" }
  ]
};

function getWeekKey() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const diff = Math.floor((now.getTime() - start.getTime()) / 86400000);
  const week = Math.ceil((diff + start.getDay() + 1) / 7);

  return `${now.getFullYear()}-W${String(week).padStart(2, "0")}`;
}

function getMonthKey() {
  return toDateKey().slice(0, 7);
}

function getDefaultDate(type: ReviewType) {
  if (type === "weekly") return getWeekKey();
  if (type === "monthly") return getMonthKey();
  return toDateKey();
}

export function ReviewPage() {
  const growth = useGrowthData();
  const [type, setType] = useState<ReviewType>("daily");
  const [date, setDate] = useState(getDefaultDate("daily"));
  const currentReview = growth.data.reviews.find((item) => item.type === type && item.date === date);
  const [saved, setSaved] = useState(false);

  const fields = useMemo(() => {
    const base: Record<string, string | number> = {};
    fieldConfigs[type].forEach((field) => {
      base[field.key] = currentReview?.fields[field.key] ?? "";
    });

    return base;
  }, [currentReview, type]);

  const [draft, setDraft] = useState<Record<string, string | number>>(fields);

  useEffect(() => {
    if (growth.state !== "ready") {
      return;
    }

    setDraft(fields);
  }, [fields, growth.state]);

  function switchType(nextType: ReviewType) {
    setType(nextType);
    setDate(getDefaultDate(nextType));
    setSaved(false);
    const existing = growth.data.reviews.find(
      (item) => item.type === nextType && item.date === getDefaultDate(nextType)
    );
    const nextFields: Record<string, string | number> = {};
    fieldConfigs[nextType].forEach((field) => {
      nextFields[field.key] = existing?.fields[field.key] ?? "";
    });
    setDraft(nextFields);
  }

  function loadDate(nextDate: string, nextType = type) {
    setDate(nextDate);
    setSaved(false);
    const existing = growth.data.reviews.find((item) => item.type === nextType && item.date === nextDate);
    const nextFields: Record<string, string | number> = {};
    fieldConfigs[nextType].forEach((field) => {
      nextFields[field.key] = existing?.fields[field.key] ?? "";
    });
    setDraft(nextFields);
  }

  if (growth.state === "loading") {
    return (
      <AppShell title="复盘系统" subtitle="正在读取本地复盘">
        <LoadingState />
      </AppShell>
    );
  }

  return (
    <AppShell title="复盘系统" subtitle="把每天的混乱，压缩成下一步行动">
      <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
        <form
          className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm"
          onSubmit={(event) => {
            event.preventDefault();
            growth.upsertReview({ type, date, fields: draft });
            setSaved(true);
          }}
        >
          <div className="flex flex-wrap gap-2">
            {(Object.keys(reviewLabels) as ReviewType[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => switchType(item)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                  type === item
                    ? "bg-[color:var(--forest)] text-white"
                    : "border border-[color:var(--line)] text-[color:var(--ink)]"
                }`}
              >
                {reviewLabels[item]}
              </button>
            ))}
          </div>

          <label className="mt-5 grid gap-2">
            <span className="text-sm font-semibold text-[color:var(--ink)]">复盘周期</span>
            <input
              type={type === "daily" ? "date" : type === "weekly" ? "week" : "month"}
              value={date}
              onChange={(event) => loadDate(event.target.value)}
              className="rounded-lg border border-[color:var(--line)] px-4 py-3 text-sm"
            />
          </label>

          <div className="mt-5 grid gap-4">
            {fieldConfigs[type].map((field) => (
              <label key={field.key} className="grid gap-2">
                <span className="text-sm font-semibold text-[color:var(--ink)]">{field.label}</span>
                {field.type === "number" ? (
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={draft[field.key]}
                    onChange={(event) =>
                      setDraft((current) => ({ ...current, [field.key]: Number(event.target.value) }))
                    }
                    className="rounded-lg border border-[color:var(--line)] px-4 py-3 text-sm"
                  />
                ) : (
                  <textarea
                    value={String(draft[field.key] ?? "")}
                    onChange={(event) =>
                      setDraft((current) => ({ ...current, [field.key]: event.target.value }))
                    }
                    rows={3}
                    className="resize-none rounded-lg border border-[color:var(--line)] px-4 py-3 text-sm leading-7"
                  />
                )}
              </label>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-3">
            <button type="submit" className="rounded-lg bg-[color:var(--ink)] px-5 py-3 text-sm font-semibold text-white">
              保存复盘
            </button>
            {saved ? <StatusBadge tone="success">已保存</StatusBadge> : null}
          </div>
        </form>

        <section className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-[color:var(--ink)]">复盘历史</h2>
              <p className="mt-1 text-sm text-[color:var(--muted)]">按时间倒序显示最近记录。</p>
            </div>
            <StatusBadge tone="muted">{growth.data.reviews.length} 条</StatusBadge>
          </div>
          <div className="mt-5 grid gap-3">
            {growth.data.reviews.length ? (
              growth.data.reviews.slice(0, 12).map((review) => (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => {
                    setType(review.type);
                    loadDate(review.date, review.type);
                  }}
                  className="rounded-lg border border-[color:var(--line)] p-4 text-left transition hover:bg-[color:var(--surface)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-[color:var(--ink)]">
                      {reviewLabels[review.type]}
                    </span>
                    <span className="text-xs text-[color:var(--muted)]">{review.date}</span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-[color:var(--muted)]">
                    {Object.values(review.fields).find(Boolean) || "暂无内容"}
                  </p>
                </button>
              ))
            ) : (
              <EmptyState title="还没有复盘" description="保存第一次复盘后，这里会成为你的成长证据库。" />
            )}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
