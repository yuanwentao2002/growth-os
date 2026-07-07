"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { href: "/", label: "首页", shortLabel: "首页" },
  { href: "/check-in", label: "打卡", shortLabel: "打卡" },
  { href: "/tasks", label: "任务", shortLabel: "任务" },
  { href: "/skills", label: "技能树", shortLabel: "技能" },
  { href: "/roadmap", label: "路线图", shortLabel: "路线" },
  { href: "/review", label: "复盘", shortLabel: "复盘" },
  { href: "/stats", label: "统计", shortLabel: "统计" },
  { href: "/notes", label: "日志", shortLabel: "日志" },
  { href: "/data", label: "数据", shortLabel: "数据" },
  { href: "/profile", label: "展示管理", shortLabel: "展示" }
];

const bottomNavItems = navItems.filter((item) =>
  ["/", "/check-in", "/tasks", "/stats", "/data"].includes(item.href)
);

type AppShellProps = {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
};

export function AppShell({ title, subtitle, actions, children }: AppShellProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen pb-24">
      <header className="sticky top-0 z-40 border-b border-[color:var(--line)] bg-white/78 backdrop-blur-xl">
        <div className="os-shell flex min-h-16 items-center justify-between gap-4 py-3">
          <div>
            <Link href="/" className="text-sm font-semibold text-[color:var(--forest)]">
              {profile.name} Growth OS
            </Link>
            <h1 className="mt-1 text-2xl font-semibold text-[color:var(--ink)] sm:text-3xl">
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-1 text-sm leading-6 text-[color:var(--muted)]">{subtitle}</p>
            ) : null}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            {actions}
          </div>
        </div>

        <div className="border-t border-[color:var(--line)] py-2">
          <div className="os-shell flex gap-2 overflow-x-auto">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`shrink-0 rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-[color:var(--forest)] text-white"
                      : "text-[color:var(--muted)] hover:bg-[color:var(--surface)] hover:text-[color:var(--ink)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      <main className="os-shell py-6 sm:py-9">{children}</main>

      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-[color:var(--line)] bg-white/88 backdrop-blur-xl md:hidden">
        <div className="grid grid-cols-5">
          {bottomNavItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-medium transition ${
                  isActive ? "text-[color:var(--forest)]" : "text-[color:var(--muted)]"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isActive ? "bg-[color:var(--forest)]" : "bg-transparent"
                  }`}
                />
                {item.shortLabel}
              </Link>
            );
          })}
        </div>
      </nav>

      <aside className="fixed left-6 top-1/2 z-30 hidden -translate-y-1/2 rounded-lg border border-[color:var(--line)] bg-[color:var(--surface-strong)] p-2 shadow-sm backdrop-blur-xl xl:block">
        <div className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-[color:var(--forest)] text-white"
                    : "text-[color:var(--muted)] hover:bg-[color:var(--surface)] hover:text-[color:var(--ink)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
