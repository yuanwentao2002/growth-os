"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/os/AppShell";
import { EmptyState } from "@/components/os/EmptyState";
import { LoadingState } from "@/components/os/LoadingState";
import { StatusBadge } from "@/components/os/StatusBadge";
import { useGrowthData } from "@/hooks/useGrowthData";
import type { GrowthNote } from "@/lib/growth/types";

type NoteDraft = Omit<GrowthNote, "id" | "createdAt" | "updatedAt">;

const emptyDraft: NoteDraft = {
  title: "",
  category: "思考",
  content: "",
  tags: [],
  pinned: false
};

function parseTags(value: string) {
  return value
    .split(/[,，\s]+/)
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export function GrowthNotesPage() {
  const growth = useGrowthData();
  const [draft, setDraft] = useState<NoteDraft>(emptyDraft);
  const [editingNote, setEditingNote] = useState<GrowthNote | null>(null);
  const [search, setSearch] = useState("");
  const [tagFilter, setTagFilter] = useState("");
  const [error, setError] = useState("");

  const allTags = useMemo(() => {
    return Array.from(new Set(growth.data.notes.flatMap((note) => note.tags))).sort();
  }, [growth.data.notes]);

  const visibleNotes = useMemo(() => {
    const query = search.trim().toLowerCase();

    return growth.data.notes
      .filter((note) => {
        const searchMatch =
          !query ||
          `${note.title} ${note.category} ${note.content} ${note.tags.join(" ")}`
            .toLowerCase()
            .includes(query);
        const tagMatch = !tagFilter || note.tags.includes(tagFilter);

        return searchMatch && tagMatch;
      })
      .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.createdAt.localeCompare(a.createdAt));
  }, [growth.data.notes, search, tagFilter]);

  if (growth.state === "loading") {
    return (
      <AppShell title="成长日志" subtitle="正在读取本地日志">
        <LoadingState />
      </AppShell>
    );
  }

  return (
    <AppShell title="成长日志" subtitle="记录思考、学习笔记、职业想法和关键感悟">
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <form
          className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm"
          onSubmit={(event) => {
            event.preventDefault();
            const title = draft.title.trim();
            const content = draft.content.trim();

            if (!title || !content) {
              setError("标题和内容都需要填写。");
              return;
            }

            const payload = { ...draft, title, content };

            if (editingNote) {
              growth.updateNote(editingNote.id, payload);
            } else {
              growth.addNote(payload);
            }

            setDraft(emptyDraft);
            setEditingNote(null);
            setError("");
          }}
        >
          <h2 className="text-xl font-semibold text-[color:var(--ink)]">
            {editingNote ? "编辑日志" : "新增日志"}
          </h2>
          <div className="mt-5 grid gap-4">
            <label className="grid gap-2">
              <span className="text-sm font-semibold text-[color:var(--ink)]">标题</span>
              <input
                value={draft.title}
                onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))}
                className="rounded-lg border border-[color:var(--line)] px-4 py-3 text-sm"
                placeholder="例如：今天关于英语学习的一个发现"
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-sm font-semibold text-[color:var(--ink)]">分类</span>
                <input
                  value={draft.category}
                  onChange={(event) => setDraft((current) => ({ ...current, category: event.target.value }))}
                  className="rounded-lg border border-[color:var(--line)] px-4 py-3 text-sm"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold text-[color:var(--ink)]">标签</span>
                <input
                  value={draft.tags.join(", ")}
                  onChange={(event) => setDraft((current) => ({ ...current, tags: parseTags(event.target.value) }))}
                  className="rounded-lg border border-[color:var(--line)] px-4 py-3 text-sm"
                  placeholder="英语, AI, 职业"
                />
              </label>
            </div>
            <label className="grid gap-2">
              <span className="text-sm font-semibold text-[color:var(--ink)]">内容</span>
              <textarea
                value={draft.content}
                onChange={(event) => setDraft((current) => ({ ...current, content: event.target.value }))}
                rows={8}
                className="resize-none rounded-lg border border-[color:var(--line)] px-4 py-3 text-sm leading-7"
                placeholder="写下真实想法，不需要漂亮。"
              />
            </label>
            <label className="flex items-center justify-between rounded-lg border border-[color:var(--line)] px-4 py-3">
              <span className="text-sm font-semibold text-[color:var(--ink)]">置顶</span>
              <input
                type="checkbox"
                checked={draft.pinned}
                onChange={(event) => setDraft((current) => ({ ...current, pinned: event.target.checked }))}
                className="h-5 w-5 accent-[color:var(--forest)]"
              />
            </label>
            {error ? <StatusBadge tone="warning">{error}</StatusBadge> : null}
            <div className="flex gap-2">
              <button type="submit" className="rounded-lg bg-[color:var(--ink)] px-5 py-3 text-sm font-semibold text-white">
                {editingNote ? "保存修改" : "保存日志"}
              </button>
              {editingNote ? (
                <button
                  type="button"
                  onClick={() => {
                    setEditingNote(null);
                    setDraft(emptyDraft);
                    setError("");
                  }}
                  className="rounded-lg border border-[color:var(--line)] px-5 py-3 text-sm font-semibold"
                >
                  取消
                </button>
              ) : null}
            </div>
          </div>
        </form>

        <section className="grid gap-5">
          <div className="rounded-lg border border-[color:var(--line)] bg-white p-5 shadow-sm">
            <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="搜索标题、内容、分类或标签"
                className="rounded-lg border border-[color:var(--line)] px-4 py-3 text-sm"
              />
              <select
                value={tagFilter}
                onChange={(event) => setTagFilter(event.target.value)}
                className="rounded-lg border border-[color:var(--line)] px-4 py-3 text-sm"
              >
                <option value="">全部标签</option>
                {allTags.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-3">
            {visibleNotes.length ? (
              visibleNotes.map((note) => (
                <article key={note.id} className="rounded-lg border border-[color:var(--line)] bg-white p-5 shadow-sm">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap gap-2">
                        {note.pinned ? <StatusBadge tone="warning">置顶</StatusBadge> : null}
                        <StatusBadge tone="muted">{note.category}</StatusBadge>
                      </div>
                      <h2 className="mt-3 text-xl font-semibold text-[color:var(--ink)]">{note.title}</h2>
                      <p className="mt-1 text-xs text-[color:var(--muted)]">{note.createdAt.slice(0, 10)}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingNote(note);
                          setDraft({
                            title: note.title,
                            category: note.category,
                            content: note.content,
                            tags: note.tags,
                            pinned: note.pinned
                          });
                          setError("");
                        }}
                        className="rounded-lg border border-[color:var(--line)] px-3 py-2 text-xs font-semibold"
                      >
                        编辑
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm("确认删除这条日志吗？")) {
                            growth.deleteNote(note.id);
                          }
                        }}
                        className="rounded-lg border border-[rgba(138,91,95,0.24)] px-3 py-2 text-xs font-semibold text-[color:var(--rose)]"
                      >
                        删除
                      </button>
                    </div>
                  </div>
                  <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-[color:var(--muted)]">{note.content}</p>
                  {note.tags.length ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {note.tags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => setTagFilter(tag)}
                          className="rounded-lg bg-[color:var(--surface)] px-3 py-1 text-xs font-semibold text-[color:var(--forest)]"
                        >
                          #{tag}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </article>
              ))
            ) : (
              <EmptyState
                title="还没有日志"
                description="记录第一条真实想法。几个月后，这会比漂亮页面更有价值。"
              />
            )}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
