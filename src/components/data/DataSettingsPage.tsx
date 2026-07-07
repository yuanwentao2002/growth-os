"use client";

import { useRef, useState } from "react";
import { AppShell } from "@/components/os/AppShell";
import { EmptyState } from "@/components/os/EmptyState";
import { LoadingState } from "@/components/os/LoadingState";
import { StatusBadge } from "@/components/os/StatusBadge";
import { useGrowthData } from "@/hooks/useGrowthData";
import { DATA_VERSION } from "@/lib/growth/types";

function formatBackupTime(value?: string) {
  if (!value) {
    return "从未备份";
  }

  return new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

export function DataSettingsPage() {
  const growth = useGrowthData();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [confirmingClear, setConfirmingClear] = useState(false);

  if (growth.state === "loading") {
    return (
      <AppShell title="数据管理" subtitle="正在读取本地数据">
        <LoadingState />
      </AppShell>
    );
  }

  if (growth.state === "error") {
    return (
      <AppShell title="数据管理" subtitle="本地数据暂时不可用">
        <EmptyState title="读取失败" description={growth.error} />
      </AppShell>
    );
  }

  return (
    <AppShell title="数据管理" subtitle="导出、导入或清空这台设备上的本地成长数据">
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-[color:var(--ink)]">当前数据</h2>
          <div className="mt-5 grid gap-3">
            <div className="flex items-center justify-between rounded-lg bg-[color:var(--surface)] px-4 py-3">
              <span className="text-sm text-[color:var(--muted)]">当前使用者</span>
              <span className="text-sm font-semibold text-[color:var(--ink)]">
                {growth.data.profile.displayName}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[color:var(--surface)] px-4 py-3">
              <span className="text-sm text-[color:var(--muted)]">数据版本</span>
              <StatusBadge>v{DATA_VERSION}</StatusBadge>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[color:var(--surface)] px-4 py-3">
              <span className="text-sm text-[color:var(--muted)]">上次备份</span>
              <span className="text-sm font-semibold text-[color:var(--ink)]">
                {formatBackupTime(growth.data.settings.lastExportedAt)}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[color:var(--surface)] px-4 py-3">
              <span className="text-sm text-[color:var(--muted)]">打卡记录</span>
              <span className="text-sm font-semibold text-[color:var(--ink)]">
                {growth.data.checkIns.length} 条
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[color:var(--surface)] px-4 py-3">
              <span className="text-sm text-[color:var(--muted)]">任务记录</span>
              <span className="text-sm font-semibold text-[color:var(--ink)]">
                {growth.data.tasks.length} 条
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[color:var(--surface)] px-4 py-3">
              <span className="text-sm text-[color:var(--muted)]">技能节点</span>
              <span className="text-sm font-semibold text-[color:var(--ink)]">
                {growth.data.skills.filter((skill) => skill.level > 0).length}/{growth.data.skills.length} 个已起步
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[color:var(--surface)] px-4 py-3">
              <span className="text-sm text-[color:var(--muted)]">路线图阶段</span>
              <span className="text-sm font-semibold text-[color:var(--ink)]">
                {growth.data.roadmap.filter((stage) => stage.progress > 0).length}/{growth.data.roadmap.length} 个已推进
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[color:var(--surface)] px-4 py-3">
              <span className="text-sm text-[color:var(--muted)]">复盘记录</span>
              <span className="text-sm font-semibold text-[color:var(--ink)]">
                {growth.data.reviews.length} 条
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[color:var(--surface)] px-4 py-3">
              <span className="text-sm text-[color:var(--muted)]">成长日志</span>
              <span className="text-sm font-semibold text-[color:var(--ink)]">
                {growth.data.notes.length} 条
              </span>
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-[color:var(--ink)]">备份与恢复</h2>
          <p className="mt-2 text-sm leading-7 text-[color:var(--muted)]">
            所有日常数据都保存在浏览器本地。导出的 JSON 可以用于换设备或重装后的恢复。
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                const json = growth.exportData();
                const blob = new Blob([json], { type: "application/json" });
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = `yuan-wentao-growth-os-${new Date().toISOString().slice(0, 10)}.json`;
                link.click();
                URL.revokeObjectURL(url);
                growth.updateSettings({ lastExportedAt: new Date().toISOString() });
                setMessage("已生成 JSON 备份。");
                setError("");
              }}
              className="rounded-lg bg-[color:var(--ink)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[color:var(--forest)]"
            >
              导出 JSON
            </button>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(growth.exportData());
                  growth.updateSettings({ lastExportedAt: new Date().toISOString() });
                  setMessage("已复制 JSON 备份到剪贴板。");
                  setError("");
                } catch {
                  setError("复制失败。当前浏览器可能限制剪贴板权限，请使用导出 JSON。");
                  setMessage("");
                }
              }}
              className="rounded-lg border border-[color:var(--line)] px-5 py-3 text-sm font-semibold text-[color:var(--ink)] transition hover:border-[color:var(--forest)] hover:text-[color:var(--forest)]"
            >
              复制备份
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-lg border border-[color:var(--line)] px-5 py-3 text-sm font-semibold text-[color:var(--ink)] transition hover:border-[color:var(--forest)] hover:text-[color:var(--forest)] sm:col-span-2"
            >
              导入 JSON
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={async (event) => {
              const file = event.target.files?.[0];

              if (!file) {
                return;
              }

              try {
                const raw = await file.text();
                growth.importData(raw);
                setMessage("导入成功，数据已恢复到本地。");
                setError("");
              } catch {
                setError("导入失败。请确认文件是从 Growth OS 导出的 JSON。");
                setMessage("");
              } finally {
                event.target.value = "";
              }
            }}
          />

          <div className="mt-6 rounded-lg border border-[rgba(138,91,95,0.2)] bg-[rgba(138,91,95,0.06)] p-4">
            <h3 className="text-sm font-semibold text-[color:var(--rose)]">清空并从 0 重新开始</h3>
            <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
              这个动作只影响当前浏览器，会清空打卡、任务、复盘、日志，并把技能等级和路线图进度恢复为 0。为了避免误触，需要点击两次确认。
            </p>
            <button
              type="button"
              onClick={() => {
                if (!confirmingClear) {
                  setConfirmingClear(true);
                  setMessage("请再次点击确认清空。");
                  setError("");
                  return;
                }

                growth.resetData();
                setConfirmingClear(false);
                setMessage("已清空并回到 0 进度。");
                setError("");
              }}
              className="mt-4 rounded-lg border border-[rgba(138,91,95,0.35)] px-4 py-2 text-sm font-semibold text-[color:var(--rose)]"
            >
              {confirmingClear ? "确认从 0 开始" : "清空并重开"}
            </button>
          </div>

          {message ? <div className="mt-4"><StatusBadge tone="success">{message}</StatusBadge></div> : null}
          {error ? <div className="mt-4"><StatusBadge tone="warning">{error}</StatusBadge></div> : null}
        </section>
      </div>
    </AppShell>
  );
}
