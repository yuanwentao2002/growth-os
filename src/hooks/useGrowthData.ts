"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createDefaultGrowthData, createEmptyCheckIn } from "@/lib/growth/defaultData";
import { createId, getNowIso, toDateKey } from "@/lib/growth/date";
import {
  clearGrowthData,
  createExportPayload,
  GROWTH_DATA_EVENT,
  loadGrowthData,
  parseImportPayload,
  saveGrowthData
} from "@/lib/growth/storage";
import type {
  DailyCheckIn,
  GrowthData,
  GrowthNote,
  GrowthTask,
  ReviewEntry,
  RoadmapStage,
  SkillNode,
  TaskDraft
} from "@/lib/growth/types";

type LoadState = "loading" | "ready" | "error";

export function useGrowthData() {
  const [data, setData] = useState<GrowthData>(() => createDefaultGrowthData());
  const [state, setState] = useState<LoadState>("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const loaded = loadGrowthData();
      setData(loaded);
      applyTheme(loaded.settings.theme);
      setState("ready");
    } catch {
      setError("本地数据读取失败。你可以导入备份，或在数据管理页清空后重新开始。");
      setState("error");
    }

    const sync = () => {
      try {
        const loaded = loadGrowthData();
        setData(loaded);
        applyTheme(loaded.settings.theme);
      } catch {
        setError("本地数据同步失败。你可以刷新页面或导入备份。");
        setState("error");
      }
    };

    window.addEventListener(GROWTH_DATA_EVENT, sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener(GROWTH_DATA_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const persist = useCallback((next: GrowthData) => {
    const withTimestamp = {
      ...next,
      settings: {
        ...next.settings,
        updatedAt: getNowIso()
      }
    };

    setData(withTimestamp);
    saveGrowthData(withTimestamp);
    applyTheme(withTimestamp.settings.theme);

    return withTimestamp;
  }, []);

  const upsertCheckIn = useCallback(
    (record: DailyCheckIn) => {
      const now = getNowIso();

      persist({
        ...data,
        checkIns: [
          {
            ...record,
            updatedAt: now,
            createdAt: record.createdAt || now
          },
          ...data.checkIns.filter((item) => item.date !== record.date)
        ].sort((a, b) => b.date.localeCompare(a.date))
      });
    },
    [data, persist]
  );

  const createCheckInForDate = useCallback(
    (date = toDateKey()) =>
      data.checkIns.find((item) => item.date === date) ?? createEmptyCheckIn(date),
    [data.checkIns]
  );

  const addTask = useCallback(
    (draft: TaskDraft) => {
      const now = getNowIso();
      const task: GrowthTask = {
        ...draft,
        id: createId("task"),
        createdAt: now,
        updatedAt: now,
        completedAt: draft.status === "done" ? now : undefined
      };

      persist({
        ...data,
        tasks: [task, ...data.tasks]
      });
    },
    [data, persist]
  );

  const updateTask = useCallback(
    (taskId: string, patch: Partial<TaskDraft>) => {
      const now = getNowIso();

      persist({
        ...data,
        tasks: data.tasks.map((task) => {
          if (task.id !== taskId) {
            return task;
          }

          const nextStatus = patch.status ?? task.status;

          return {
            ...task,
            ...patch,
            updatedAt: now,
            completedAt:
              nextStatus === "done" ? task.completedAt ?? now : undefined
          };
        })
      });
    },
    [data, persist]
  );

  const deleteTask = useCallback(
    (taskId: string) => {
      persist({
        ...data,
        tasks: data.tasks.filter((task) => task.id !== taskId)
      });
    },
    [data, persist]
  );

  const updateSkill = useCallback(
    (skillId: string, patch: Partial<Pick<SkillNode, "level" | "description" | "nextAction">>) => {
      const now = getNowIso();

      persist({
        ...data,
        skills: data.skills.map((skill) =>
          skill.id === skillId
            ? {
                ...skill,
                ...patch,
                level:
                  typeof patch.level === "number"
                    ? Math.max(0, Math.min(10, patch.level))
                    : skill.level,
                updatedAt: now
              }
            : skill
        )
      });
    },
    [data, persist]
  );

  const updateRoadmapStage = useCallback(
    (stageId: string, patch: Partial<Omit<RoadmapStage, "id" | "updatedAt">>) => {
      const now = getNowIso();

      persist({
        ...data,
        roadmap: data.roadmap.map((stage) =>
          stage.id === stageId
            ? {
                ...stage,
                ...patch,
                progress:
                  typeof patch.progress === "number"
                    ? Math.max(0, Math.min(100, patch.progress))
                    : stage.progress,
                updatedAt: now
              }
            : stage
        )
      });
    },
    [data, persist]
  );

  const upsertReview = useCallback(
    (review: Omit<ReviewEntry, "id" | "createdAt" | "updatedAt"> & { id?: string }) => {
      const now = getNowIso();
      const existing = data.reviews.find(
        (item) => item.type === review.type && item.date === review.date
      );
      const nextReview: ReviewEntry = {
        id: review.id ?? existing?.id ?? createId("review"),
        type: review.type,
        date: review.date,
        fields: review.fields,
        createdAt: existing?.createdAt ?? now,
        updatedAt: now
      };

      persist({
        ...data,
        reviews: [
          nextReview,
          ...data.reviews.filter(
            (item) => !(item.type === review.type && item.date === review.date)
          )
        ].sort((a, b) => b.date.localeCompare(a.date))
      });
    },
    [data, persist]
  );

  const addNote = useCallback(
    (draft: Omit<GrowthNote, "id" | "createdAt" | "updatedAt">) => {
      const now = getNowIso();

      persist({
        ...data,
        notes: [
          {
            ...draft,
            id: createId("note"),
            createdAt: now,
            updatedAt: now
          },
          ...data.notes
        ]
      });
    },
    [data, persist]
  );

  const updateNote = useCallback(
    (noteId: string, patch: Partial<Omit<GrowthNote, "id" | "createdAt" | "updatedAt">>) => {
      const now = getNowIso();

      persist({
        ...data,
        notes: data.notes.map((note) =>
          note.id === noteId
            ? {
                ...note,
                ...patch,
                updatedAt: now
              }
            : note
        )
      });
    },
    [data, persist]
  );

  const deleteNote = useCallback(
    (noteId: string) => {
      persist({
        ...data,
        notes: data.notes.filter((note) => note.id !== noteId)
      });
    },
    [data, persist]
  );

  const updateSettings = useCallback(
    (patch: Partial<GrowthData["settings"]>) => {
      persist({
        ...data,
        settings: {
          ...data.settings,
          ...patch
        }
      });
    },
    [data, persist]
  );

  const importData = useCallback(
    (raw: string) => {
      const next = parseImportPayload(raw);
      persist(next);
    },
    [persist]
  );

  const exportData = useCallback(() => {
    return JSON.stringify(createExportPayload(data), null, 2);
  }, [data]);

  const resetData = useCallback(() => {
    clearGrowthData();
    const next = createDefaultGrowthData();
    setData(next);
    saveGrowthData(next);
    applyTheme(next.settings.theme);
  }, []);

  return useMemo(
    () => ({
      data,
      state,
      error,
      isReady: state === "ready",
      upsertCheckIn,
      createCheckInForDate,
      addTask,
      updateTask,
      deleteTask,
      updateSkill,
      updateRoadmapStage,
      upsertReview,
      addNote,
      updateNote,
      deleteNote,
      updateSettings,
      importData,
      exportData,
      resetData
    }),
    [
      addTask,
      createCheckInForDate,
      data,
      deleteTask,
      error,
      exportData,
      importData,
      addNote,
      deleteNote,
      resetData,
      state,
      updateRoadmapStage,
      updateSkill,
      updateNote,
      updateSettings,
      updateTask,
      upsertCheckIn,
      upsertReview
    ]
  );
}

function applyTheme(theme: GrowthData["settings"]["theme"]) {
  if (typeof document === "undefined") {
    return;
  }

  const resolved =
    theme === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : theme;

  document.documentElement.dataset.theme = resolved;
}
