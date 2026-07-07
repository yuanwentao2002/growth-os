"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/os/AppShell";
import { EmptyState } from "@/components/os/EmptyState";
import { LoadingState } from "@/components/os/LoadingState";
import { StatusBadge } from "@/components/os/StatusBadge";
import { TaskCard } from "@/components/tasks/TaskCard";
import { useGrowthData } from "@/hooks/useGrowthData";
import { toDateKey } from "@/lib/growth/date";
import {
  taskPriorityOptions,
  taskStatusOptions,
  taskTypeOptions
} from "@/lib/growth/labels";
import type { GrowthTask, TaskDraft, TaskStatus, TaskType } from "@/lib/growth/types";

type StatusFilter = "active" | "all" | TaskStatus;
type TypeFilter = "all" | TaskType;

const taskTemplates: Array<Pick<TaskDraft, "title" | "type" | "priority" | "notes">> = [
  {
    title: "完成 30 分钟英语输入",
    type: "english",
    priority: "high",
    notes: "听力、阅读或跟读任选一种，关键是完成。"
  },
  {
    title: "推进一个代码小任务",
    type: "tech",
    priority: "high",
    notes: "限定 45 分钟，优先完成一个可提交的小改动。"
  },
  {
    title: "完成身体维护",
    type: "body",
    priority: "medium",
    notes: "散步、拉伸、力量训练或恢复都可以。"
  },
  {
    title: "整理一条海外发展信息",
    type: "longTerm",
    priority: "medium",
    notes: "记录学校、岗位、申请要求或资金信息。"
  }
];

function createEmptyDraft(): TaskDraft {
  return {
    title: "",
    type: "tech",
    priority: "medium",
    status: "notStarted",
    dueDate: toDateKey(),
    notes: ""
  };
}

export function TasksPage() {
  const growth = useGrowthData();
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("active");
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState<TaskDraft>(() => createEmptyDraft());
  const [editingTask, setEditingTask] = useState<GrowthTask | null>(null);
  const [formError, setFormError] = useState("");

  const visibleTasks = useMemo(() => {
    const query = search.trim().toLowerCase();

    return growth.data.tasks.filter((task) => {
      const typeMatch = typeFilter === "all" || task.type === typeFilter;
      const statusMatch =
        statusFilter === "all"
          ? true
          : statusFilter === "active"
            ? task.status !== "done"
            : task.status === statusFilter;
      const searchMatch =
        !query ||
        `${task.title} ${task.notes}`.toLowerCase().includes(query);

      return typeMatch && statusMatch && searchMatch;
    });
  }, [growth.data.tasks, search, statusFilter, typeFilter]);

  const completedTasks = useMemo(
    () => growth.data.tasks.filter((task) => task.status === "done"),
    [growth.data.tasks]
  );

  if (growth.state === "loading") {
    return (
      <AppShell title="任务系统" subtitle="正在读取本地任务">
        <LoadingState />
      </AppShell>
    );
  }

  if (growth.state === "error") {
    return (
      <AppShell title="任务系统" subtitle="本地数据暂时不可用">
        <EmptyState title="读取失败" description={growth.error} />
      </AppShell>
    );
  }

  return (
    <AppShell title="任务系统" subtitle="轻量记录，不追求复杂，只追求每天能推进">
      <div className="grid gap-5 lg:grid-cols-[0.86fr_1.14fr]">
        <form
          className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm"
          onSubmit={(event) => {
            event.preventDefault();
            const title = draft.title.trim();

            if (!title) {
              setFormError("请先写一个任务标题。");
              return;
            }

            const payload = {
              ...draft,
              title
            };

            if (editingTask) {
              growth.updateTask(editingTask.id, payload);
            } else {
              growth.addTask(payload);
            }

            setDraft(createEmptyDraft());
            setEditingTask(null);
            setFormError("");
          }}
        >
          <div>
            <h2 className="text-xl font-semibold text-[color:var(--ink)]">
              {editingTask ? "编辑任务" : "新增任务"}
            </h2>
            <p className="mt-1 text-sm text-[color:var(--muted)]">
              任务要小、明确、可完成。完成后会进入完成列表，不会消失。
            </p>
          </div>

          {!editingTask ? (
            <div className="mt-5 rounded-lg bg-[color:var(--surface)] p-4">
              <p className="text-sm font-semibold text-[color:var(--ink)]">快捷模板</p>
              <div className="mt-3 grid gap-2">
                {taskTemplates.map((template) => (
                  <button
                    key={template.title}
                    type="button"
                    onClick={() =>
                      setDraft((current) => ({
                        ...current,
                        ...template,
                        status: "notStarted",
                        dueDate: toDateKey()
                      }))
                    }
                    className="rounded-lg border border-[color:var(--line)] bg-white px-3 py-2 text-left text-sm font-medium text-[color:var(--ink)] transition hover:border-[color:var(--forest)]"
                  >
                    {template.title}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-6 grid gap-4">
            <label className="grid gap-2">
              <span className="text-sm font-semibold text-[color:var(--ink)]">标题</span>
              <input
                value={draft.title}
                onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))}
                placeholder="例如：完成 30 分钟英语听力"
                className="rounded-lg border border-[color:var(--line)] bg-white px-4 py-3 text-sm text-[color:var(--ink)] outline-none transition focus:border-[color:var(--forest)]"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-sm font-semibold text-[color:var(--ink)]">类型</span>
                <select
                  value={draft.type}
                  onChange={(event) =>
                    setDraft((current) => ({ ...current, type: event.target.value as TaskType }))
                  }
                  className="rounded-lg border border-[color:var(--line)] bg-white px-4 py-3 text-sm text-[color:var(--ink)]"
                >
                  {taskTypeOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold text-[color:var(--ink)]">优先级</span>
                <select
                  value={draft.priority}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      priority: event.target.value as TaskDraft["priority"]
                    }))
                  }
                  className="rounded-lg border border-[color:var(--line)] bg-white px-4 py-3 text-sm text-[color:var(--ink)]"
                >
                  {taskPriorityOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-sm font-semibold text-[color:var(--ink)]">状态</span>
                <select
                  value={draft.status}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      status: event.target.value as TaskStatus
                    }))
                  }
                  className="rounded-lg border border-[color:var(--line)] bg-white px-4 py-3 text-sm text-[color:var(--ink)]"
                >
                  {taskStatusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold text-[color:var(--ink)]">截止日期</span>
                <input
                  type="date"
                  value={draft.dueDate}
                  onChange={(event) => setDraft((current) => ({ ...current, dueDate: event.target.value }))}
                  className="rounded-lg border border-[color:var(--line)] bg-white px-4 py-3 text-sm text-[color:var(--ink)]"
                />
              </label>
            </div>

            <label className="grid gap-2">
              <span className="text-sm font-semibold text-[color:var(--ink)]">备注</span>
              <textarea
                value={draft.notes}
                onChange={(event) => setDraft((current) => ({ ...current, notes: event.target.value }))}
                rows={4}
                placeholder="可以写任务背景、具体标准或提醒。"
                className="resize-none rounded-lg border border-[color:var(--line)] bg-white px-4 py-3 text-sm leading-7 text-[color:var(--ink)] outline-none transition focus:border-[color:var(--forest)]"
              />
            </label>

            {formError ? <StatusBadge tone="warning">{formError}</StatusBadge> : null}

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                className="rounded-lg bg-[color:var(--ink)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[color:var(--forest)]"
              >
                {editingTask ? "保存修改" : "添加任务"}
              </button>
              {editingTask ? (
                <button
                  type="button"
                  onClick={() => {
                    setEditingTask(null);
                    setDraft(createEmptyDraft());
                    setFormError("");
                  }}
                  className="rounded-lg border border-[color:var(--line)] px-5 py-3 text-sm font-semibold text-[color:var(--ink)]"
                >
                  取消编辑
                </button>
              ) : null}
            </div>
          </div>
        </form>

        <section className="grid gap-5">
          <div className="rounded-lg border border-[color:var(--line)] bg-white p-5 shadow-sm">
            <div className="grid gap-3 sm:grid-cols-[1fr_180px_180px]">
              <label className="grid gap-2">
                <span className="text-sm font-semibold text-[color:var(--ink)]">搜索任务</span>
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="搜索标题或备注"
                  className="rounded-lg border border-[color:var(--line)] bg-white px-4 py-3 text-sm text-[color:var(--ink)]"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold text-[color:var(--ink)]">按类型筛选</span>
                <select
                  value={typeFilter}
                  onChange={(event) => setTypeFilter(event.target.value as TypeFilter)}
                  className="rounded-lg border border-[color:var(--line)] bg-white px-4 py-3 text-sm text-[color:var(--ink)]"
                >
                  <option value="all">全部类型</option>
                  {taskTypeOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold text-[color:var(--ink)]">按状态筛选</span>
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value as StatusFilter)}
                  className="rounded-lg border border-[color:var(--line)] bg-white px-4 py-3 text-sm text-[color:var(--ink)]"
                >
                  <option value="active">未完成任务</option>
                  <option value="all">全部任务</option>
                  {taskStatusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="grid gap-3">
            {visibleTasks.length ? (
              visibleTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={(nextTask) => {
                    setEditingTask(nextTask);
                    setDraft({
                      title: nextTask.title,
                      type: nextTask.type,
                      priority: nextTask.priority,
                      status: nextTask.status,
                      dueDate: nextTask.dueDate,
                      notes: nextTask.notes
                    });
                    setFormError("");
                  }}
                  onDelete={(taskId) => {
                    if (window.confirm("确认删除这个任务吗？")) {
                      growth.deleteTask(taskId);
                    }
                  }}
                  onStatusChange={(taskId, status) => growth.updateTask(taskId, { status })}
                />
              ))
            ) : (
              <EmptyState
                title="当前筛选下没有任务"
                description="可以放宽筛选条件，或者新增一个今天真正能推进的小任务。"
              />
            )}
          </div>

          <section className="rounded-lg border border-[color:var(--line)] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-[color:var(--ink)]">完成列表</h2>
              <StatusBadge tone="success">{completedTasks.length} 个</StatusBadge>
            </div>
            <div className="mt-4 grid gap-3">
              {completedTasks.length ? (
                completedTasks.slice(0, 8).map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    compact
                    onStatusChange={(taskId, status) => growth.updateTask(taskId, { status })}
                  />
                ))
              ) : (
                <EmptyState
                  title="还没有完成任务"
                  description="完成的任务会留在这里，作为你的积累记录。"
                />
              )}
            </div>
          </section>
        </section>
      </div>
    </AppShell>
  );
}
