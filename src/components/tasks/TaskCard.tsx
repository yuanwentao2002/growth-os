"use client";

import { taskPriorityLabels, taskStatusLabels, taskTypeLabels } from "@/lib/growth/labels";
import type { GrowthTask, TaskStatus } from "@/lib/growth/types";
import { StatusBadge } from "@/components/os/StatusBadge";

type TaskCardProps = {
  task: GrowthTask;
  onEdit?: (task: GrowthTask) => void;
  onDelete?: (taskId: string) => void;
  onStatusChange?: (taskId: string, status: TaskStatus) => void;
  compact?: boolean;
};

export function TaskCard({ task, onEdit, onDelete, onStatusChange, compact }: TaskCardProps) {
  const isDone = task.status === "done";

  return (
    <article className="rounded-lg border border-[color:var(--line)] bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap gap-2">
            <StatusBadge tone={isDone ? "success" : task.priority === "high" ? "warning" : "muted"}>
              {taskPriorityLabels[task.priority]}优先级
            </StatusBadge>
            <StatusBadge>{taskTypeLabels[task.type]}</StatusBadge>
            <StatusBadge tone={isDone ? "success" : "default"}>
              {taskStatusLabels[task.status]}
            </StatusBadge>
          </div>
          <h3 className="mt-3 text-lg font-semibold text-[color:var(--ink)]">{task.title}</h3>
          {task.dueDate ? (
            <p className="mt-2 text-sm text-[color:var(--muted)]">截止：{task.dueDate}</p>
          ) : null}
          {!compact && task.notes ? (
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{task.notes}</p>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-2 sm:justify-end">
          {onStatusChange && task.status !== "done" ? (
            <button
              type="button"
              onClick={() => onStatusChange(task.id, "done")}
              className="rounded-lg bg-[color:var(--forest)] px-3 py-2 text-xs font-semibold text-white"
            >
              完成
            </button>
          ) : null}
          {onStatusChange && task.status === "done" ? (
            <button
              type="button"
              onClick={() => onStatusChange(task.id, "inProgress")}
              className="rounded-lg border border-[color:var(--line)] px-3 py-2 text-xs font-semibold text-[color:var(--ink)]"
            >
              恢复
            </button>
          ) : null}
          {onStatusChange && task.status !== "inProgress" && task.status !== "done" ? (
            <button
              type="button"
              onClick={() => onStatusChange(task.id, "inProgress")}
              className="rounded-lg border border-[color:var(--line)] px-3 py-2 text-xs font-semibold text-[color:var(--ink)]"
            >
              开始
            </button>
          ) : null}
          {onEdit ? (
            <button
              type="button"
              onClick={() => onEdit(task)}
              className="rounded-lg border border-[color:var(--line)] px-3 py-2 text-xs font-semibold text-[color:var(--ink)]"
            >
              编辑
            </button>
          ) : null}
          {onDelete ? (
            <button
              type="button"
              onClick={() => onDelete(task.id)}
              className="rounded-lg border border-[rgba(138,91,95,0.24)] px-3 py-2 text-xs font-semibold text-[color:var(--rose)]"
            >
              删除
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
