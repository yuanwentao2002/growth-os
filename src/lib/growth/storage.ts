import { createDefaultGrowthData } from "./defaultData";
import { getNowIso } from "./date";
import { DATA_VERSION, type GrowthData, type GrowthDataExport } from "./types";

const STORAGE_KEY = "yuan-wentao-growth-os:v2";
export const GROWTH_DATA_EVENT = "yuan-wentao-growth-data-updated";

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function normalizeGrowthData(value: unknown): GrowthData {
  const fallback = createDefaultGrowthData();

  if (!isRecord(value)) {
    return fallback;
  }

  const profile = isRecord(value.profile) ? value.profile : {};
  const settings = isRecord(value.settings) ? value.settings : {};
  const displayName =
    typeof profile.displayName === "string" && profile.displayName.trim()
      ? profile.displayName.trim()
      : fallback.profile.displayName;

  return {
    ...fallback,
    version: DATA_VERSION,
    profile: {
      displayName: displayName === "Tao" ? fallback.profile.displayName : displayName
    },
    checkIns: Array.isArray(value.checkIns) ? (value.checkIns as GrowthData["checkIns"]) : [],
    tasks: Array.isArray(value.tasks) ? (value.tasks as GrowthData["tasks"]) : [],
    skills:
      Array.isArray(value.skills) && value.skills.length
        ? (value.skills as GrowthData["skills"])
        : fallback.skills,
    roadmap:
      Array.isArray(value.roadmap) && value.roadmap.length
        ? (value.roadmap as GrowthData["roadmap"])
        : fallback.roadmap,
    reviews: Array.isArray(value.reviews) ? (value.reviews as GrowthData["reviews"]) : [],
    notes: Array.isArray(value.notes) ? (value.notes as GrowthData["notes"]) : [],
    settings: {
      theme:
        settings.theme === "dark" || settings.theme === "system" || settings.theme === "light"
          ? settings.theme
          : fallback.settings.theme,
      createdAt:
        typeof settings.createdAt === "string" ? settings.createdAt : fallback.settings.createdAt,
      updatedAt: typeof settings.updatedAt === "string" ? settings.updatedAt : getNowIso(),
      lastExportedAt:
        typeof settings.lastExportedAt === "string" ? settings.lastExportedAt : undefined
    }
  };
}

export function loadGrowthData(): GrowthData {
  if (typeof window === "undefined") {
    return createDefaultGrowthData();
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return createDefaultGrowthData();
  }

  return normalizeGrowthData(JSON.parse(raw));
}

export function saveGrowthData(data: GrowthData) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  window.dispatchEvent(new CustomEvent(GROWTH_DATA_EVENT));
}

export function clearGrowthData() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(STORAGE_KEY);
}

export function createExportPayload(data: GrowthData): GrowthDataExport {
  return {
    version: DATA_VERSION,
    exportedAt: getNowIso(),
    data
  };
}

export function parseImportPayload(raw: string): GrowthData {
  const parsed = JSON.parse(raw) as unknown;

  if (isRecord(parsed) && "data" in parsed) {
    return normalizeGrowthData(parsed.data);
  }

  return normalizeGrowthData(parsed);
}
