"use client";

import { useGrowthData } from "@/hooks/useGrowthData";
import type { GrowthData } from "@/lib/growth/types";

const themeLabels: Record<GrowthData["settings"]["theme"], string> = {
  light: "浅色",
  dark: "深色",
  system: "跟随系统"
};

export function ThemeToggle() {
  const growth = useGrowthData();

  if (!growth.isReady) {
    return null;
  }

  const nextTheme =
    growth.data.settings.theme === "light"
      ? "dark"
      : growth.data.settings.theme === "dark"
        ? "system"
        : "light";

  return (
    <button
      type="button"
      onClick={() => growth.updateSettings({ theme: nextTheme })}
      className="rounded-lg border border-[color:var(--line)] bg-[color:var(--surface-strong)] px-3 py-2 text-xs font-semibold text-[color:var(--ink)] shadow-sm transition hover:border-[color:var(--forest)]"
      title={`当前：${themeLabels[growth.data.settings.theme]}`}
    >
      {themeLabels[growth.data.settings.theme]}
    </button>
  );
}
