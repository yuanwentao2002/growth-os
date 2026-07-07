"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/os/AppShell";
import { LoadingState } from "@/components/os/LoadingState";
import { ProgressBar } from "@/components/os/ProgressBar";
import { StatusBadge } from "@/components/os/StatusBadge";
import { useGrowthData } from "@/hooks/useGrowthData";
import type { SkillNode } from "@/lib/growth/types";

export function SkillsPage() {
  const growth = useGrowthData();
  const [editingId, setEditingId] = useState("");
  const [draft, setDraft] = useState<Pick<SkillNode, "level" | "description" | "nextAction">>({
    level: 0,
    description: "",
    nextAction: ""
  });

  const skills = useMemo(() => {
    return growth.data.skills.map((skill) => ({
      ...skill,
      relatedTaskCount: growth.data.tasks.filter((task) =>
        task.title.includes(skill.category.replace(" / 大模型", ""))
      ).length
    }));
  }, [growth.data.skills, growth.data.tasks]);

  if (growth.state === "loading") {
    return (
      <AppShell title="技能树" subtitle="正在读取本地技能数据">
        <LoadingState />
      </AppShell>
    );
  }

  return (
    <AppShell title="技能树" subtitle="克制地追踪能力，不做复杂游戏化">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {skills.map((skill) => {
          const isEditing = editingId === skill.id;

          return (
            <article key={skill.id} className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[color:var(--brass)]">{skill.category}</p>
                  <h2 className="mt-2 text-2xl font-semibold text-[color:var(--ink)]">
                    Lv.{skill.level}
                  </h2>
                </div>
                <StatusBadge tone="muted">{skill.relatedTaskCount} 个相关任务</StatusBadge>
              </div>

              <div className="mt-5">
                <ProgressBar value={skill.level * 10} label="当前等级" />
              </div>

              {isEditing ? (
                <div className="mt-5 grid gap-4">
                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-[color:var(--ink)]">等级 0-10</span>
                    <input
                      type="number"
                      min={0}
                      max={10}
                      value={draft.level}
                      onChange={(event) =>
                        setDraft((current) => ({
                          ...current,
                          level: Number(event.target.value)
                        }))
                      }
                      className="rounded-lg border border-[color:var(--line)] px-4 py-3 text-sm"
                    />
                  </label>
                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-[color:var(--ink)]">当前说明</span>
                    <textarea
                      value={draft.description}
                      onChange={(event) =>
                        setDraft((current) => ({ ...current, description: event.target.value }))
                      }
                      rows={3}
                      className="resize-none rounded-lg border border-[color:var(--line)] px-4 py-3 text-sm leading-7"
                    />
                  </label>
                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-[color:var(--ink)]">下一步行动</span>
                    <textarea
                      value={draft.nextAction}
                      onChange={(event) =>
                        setDraft((current) => ({ ...current, nextAction: event.target.value }))
                      }
                      rows={3}
                      className="resize-none rounded-lg border border-[color:var(--line)] px-4 py-3 text-sm leading-7"
                    />
                  </label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        growth.updateSkill(skill.id, draft);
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
                <>
                  <p className="mt-5 text-sm leading-7 text-[color:var(--muted)]">{skill.description}</p>
                  <div className="mt-5 rounded-lg bg-[color:var(--surface)] p-4">
                    <p className="text-xs font-semibold text-[color:var(--brass)]">下一步</p>
                    <p className="mt-2 text-sm leading-7 text-[color:var(--ink)]">{skill.nextAction}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(skill.id);
                      setDraft({
                        level: skill.level,
                        description: skill.description,
                        nextAction: skill.nextAction
                      });
                    }}
                    className="mt-5 rounded-lg border border-[color:var(--line)] px-4 py-2 text-sm font-semibold text-[color:var(--ink)]"
                  >
                    编辑技能
                  </button>
                </>
              )}
            </article>
          );
        })}
      </div>
    </AppShell>
  );
}
