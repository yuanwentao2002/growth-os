"use client";

import { useState } from "react";
import { AppShell } from "@/components/os/AppShell";
import { LoadingState } from "@/components/os/LoadingState";
import { ProgressBar } from "@/components/os/ProgressBar";
import { StatusBadge } from "@/components/os/StatusBadge";
import { useGrowthData } from "@/hooks/useGrowthData";
import type { RoadmapStage } from "@/lib/growth/types";

type RoadmapDraft = Pick<RoadmapStage, "goal" | "keyTasks" | "progress" | "risks" | "nextAction">;

export function RoadmapOsPage() {
  const growth = useGrowthData();
  const [editingId, setEditingId] = useState("");
  const [draft, setDraft] = useState<RoadmapDraft>({
    goal: "",
    keyTasks: [],
    progress: 0,
    risks: "",
    nextAction: ""
  });

  if (growth.state === "loading") {
    return (
      <AppShell title="长期路线图" subtitle="正在读取本地路线图">
        <LoadingState />
      </AppShell>
    );
  }

  return (
    <AppShell title="长期路线图" subtitle="把长期目标拆成可维护的阶段，而不是一次性幻想">
      <div className="grid gap-5">
        {growth.data.roadmap.map((stage, index) => {
          const isEditing = editingId === stage.id;

          return (
            <article key={stage.id} className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm">
              <div className="grid gap-5 lg:grid-cols-[0.7fr_1.3fr]">
                <div>
                  <StatusBadge tone={index === 0 ? "success" : "muted"}>{stage.title}</StatusBadge>
                  <h2 className="mt-4 text-2xl font-semibold text-[color:var(--ink)]">{stage.goal}</h2>
                  <div className="mt-5">
                    <ProgressBar value={stage.progress} label="当前进度" />
                  </div>
                </div>

                {isEditing ? (
                  <div className="grid gap-4">
                    <label className="grid gap-2">
                      <span className="text-sm font-semibold text-[color:var(--ink)]">阶段目标</span>
                      <textarea
                        value={draft.goal}
                        onChange={(event) => setDraft((current) => ({ ...current, goal: event.target.value }))}
                        rows={2}
                        className="resize-none rounded-lg border border-[color:var(--line)] px-4 py-3 text-sm leading-7"
                      />
                    </label>
                    <label className="grid gap-2">
                      <span className="text-sm font-semibold text-[color:var(--ink)]">关键任务（每行一个）</span>
                      <textarea
                        value={draft.keyTasks.join("\n")}
                        onChange={(event) =>
                          setDraft((current) => ({
                            ...current,
                            keyTasks: event.target.value.split("\n").filter(Boolean)
                          }))
                        }
                        rows={4}
                        className="resize-none rounded-lg border border-[color:var(--line)] px-4 py-3 text-sm leading-7"
                      />
                    </label>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="grid gap-2">
                        <span className="text-sm font-semibold text-[color:var(--ink)]">进度 0-100</span>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={draft.progress}
                          onChange={(event) =>
                            setDraft((current) => ({ ...current, progress: Number(event.target.value) }))
                          }
                          className="rounded-lg border border-[color:var(--line)] px-4 py-3 text-sm"
                        />
                      </label>
                      <label className="grid gap-2">
                        <span className="text-sm font-semibold text-[color:var(--ink)]">风险提醒</span>
                        <input
                          value={draft.risks}
                          onChange={(event) => setDraft((current) => ({ ...current, risks: event.target.value }))}
                          className="rounded-lg border border-[color:var(--line)] px-4 py-3 text-sm"
                        />
                      </label>
                    </div>
                    <label className="grid gap-2">
                      <span className="text-sm font-semibold text-[color:var(--ink)]">下一步动作</span>
                      <input
                        value={draft.nextAction}
                        onChange={(event) =>
                          setDraft((current) => ({ ...current, nextAction: event.target.value }))
                        }
                        className="rounded-lg border border-[color:var(--line)] px-4 py-3 text-sm"
                      />
                    </label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          growth.updateRoadmapStage(stage.id, draft);
                          setEditingId("");
                        }}
                        className="rounded-lg bg-[color:var(--ink)] px-4 py-2 text-sm font-semibold text-white"
                      >
                        保存
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId("")}
                        className="rounded-lg border border-[color:var(--line)] px-4 py-2 text-sm font-semibold"
                      >
                        取消
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {stage.keyTasks.map((task) => (
                        <div key={task} className="rounded-lg bg-[color:var(--surface)] p-4 text-sm text-[color:var(--ink)]">
                          {task}
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 grid gap-4 md:grid-cols-2">
                      <div className="rounded-lg border border-[color:var(--line)] p-4">
                        <p className="text-xs font-semibold text-[color:var(--rose)]">风险提醒</p>
                        <p className="mt-2 text-sm leading-7 text-[color:var(--muted)]">{stage.risks}</p>
                      </div>
                      <div className="rounded-lg border border-[color:var(--line)] p-4">
                        <p className="text-xs font-semibold text-[color:var(--brass)]">下一步动作</p>
                        <p className="mt-2 text-sm leading-7 text-[color:var(--muted)]">{stage.nextAction}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(stage.id);
                        setDraft({
                          goal: stage.goal,
                          keyTasks: stage.keyTasks,
                          progress: stage.progress,
                          risks: stage.risks,
                          nextAction: stage.nextAction
                        });
                      }}
                      className="mt-5 rounded-lg border border-[color:var(--line)] px-4 py-2 text-sm font-semibold"
                    >
                      编辑阶段
                    </button>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </AppShell>
  );
}
