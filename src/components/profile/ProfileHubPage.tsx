"use client";

import Image from "next/image";
import Link from "next/link";
import { AppShell } from "@/components/os/AppShell";
import { StatusBadge } from "@/components/os/StatusBadge";
import { profile } from "@/data/profile";
import { useGrowthData } from "@/hooks/useGrowthData";

const privacyChecks = [
  "不展示工作单位",
  "不展示城市/地址",
  "不展示手机号",
  "不展示证件信息",
  "不展示家庭和医疗信息"
];

export function ProfileHubPage() {
  const growth = useGrowthData();

  return (
    <AppShell
      title="展示页"
      subtitle="管理公开形象，不离开苑文韬的个人成长系统"
      actions={
        <Link
          href="/public-profile"
          className="rounded-lg bg-[color:var(--ink)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[color:var(--forest)]"
        >
          公开预览
        </Link>
      }
    >
      <div className="grid gap-5">
        <section className="overflow-hidden rounded-lg border border-[color:var(--line)] bg-white shadow-sm">
          <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative min-h-72">
              <Image
                src={profile.heroImage}
                alt="公开展示页视觉预览"
                fill
                sizes="(max-width: 1024px) 100vw, 44vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(247,245,240,0.2),rgba(247,245,240,0.72))]" />
            </div>
            <div className="p-6 sm:p-8">
              <StatusBadge tone="success">公开安全版本</StatusBadge>
              <h2 className="mt-5 text-4xl font-semibold text-[color:var(--ink)] sm:text-5xl">
                {profile.name}
              </h2>
              <p className="mt-5 text-xl leading-9 text-[color:var(--forest)]">{profile.tagline}</p>
              <p className="mt-5 text-base leading-8 text-[color:var(--muted)]">{profile.intro}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/public-profile"
                  className="rounded-lg bg-[color:var(--ink)] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[color:var(--forest)]"
                >
                  查看完整公开页
                </Link>
                <Link
                  href="/"
                  className="rounded-lg border border-[color:var(--line)] px-5 py-3 text-center text-sm font-semibold text-[color:var(--ink)] transition hover:border-[color:var(--forest)]"
                >
                  返回控制台
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-[color:var(--ink)]">公开内容来源</h2>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
              展示页内容来自 `src/data/profile.ts`。这里适合放公开、长期稳定的信息；每日打卡、
              任务、复盘和日志仍然只保存在浏览器本地，不会出现在公开展示页。
            </p>
            <div className="mt-5 grid gap-3">
              <div className="rounded-lg bg-[color:var(--surface)] p-4">
                <p className="text-xs font-semibold text-[color:var(--brass)]">公开项目</p>
                <p className="mt-2 text-2xl font-semibold text-[color:var(--ink)]">
                  {profile.projects.length}
                </p>
              </div>
              <div className="rounded-lg bg-[color:var(--surface)] p-4">
                <p className="text-xs font-semibold text-[color:var(--brass)]">公开笔记占位</p>
                <p className="mt-2 text-2xl font-semibold text-[color:var(--ink)]">
                  {profile.posts.length}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-[color:var(--ink)]">隐私检查</h2>
                <p className="mt-2 text-sm leading-7 text-[color:var(--muted)]">
                  展示页只表达方向、能力和长期计划，不暴露具体私人信息。
                </p>
              </div>
              <StatusBadge tone="success">已通过</StatusBadge>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {privacyChecks.map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-3 text-sm font-medium text-[color:var(--ink)]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          <div className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm">
            <p className="text-sm text-[color:var(--muted)]">本地打卡记录</p>
            <p className="mt-3 text-3xl font-semibold text-[color:var(--ink)]">
              {growth.data.checkIns.length}
            </p>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
              只用于个人系统，不会进入公开展示页。
            </p>
          </div>
          <div className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm">
            <p className="text-sm text-[color:var(--muted)]">本地任务</p>
            <p className="mt-3 text-3xl font-semibold text-[color:var(--ink)]">
              {growth.data.tasks.length}
            </p>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
              可沉淀为未来公开项目，但默认不公开。
            </p>
          </div>
          <div className="rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm">
            <p className="text-sm text-[color:var(--muted)]">成长日志</p>
            <p className="mt-3 text-3xl font-semibold text-[color:var(--ink)]">
              {growth.data.notes.length}
            </p>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">
              这些是私人草稿，不会自动展示。
            </p>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
