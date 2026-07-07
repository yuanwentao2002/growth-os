import Image from "next/image";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[86svh] items-end overflow-hidden pt-16">
      <Image
        src={profile.heroImage}
        alt="一张安静的书桌，包含技术学习、笔记、健身和全球规划元素。"
        fill
        priority
        sizes="100vw"
        className="soft-reveal object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(247,245,240,0.96)_0%,rgba(247,245,240,0.82)_33%,rgba(247,245,240,0.34)_64%,rgba(247,245,240,0.18)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--background)] to-transparent" />

      <div className="section-shell relative z-10 pb-16 sm:pb-20">
        <div className="max-w-3xl">
          <p className="fade-up mb-5 text-sm font-medium uppercase text-[color:var(--brass)]">
            早期职业阶段的技术从业者
          </p>
          <h1 className="fade-up text-balance text-6xl font-semibold text-[color:var(--ink)] sm:text-7xl lg:text-8xl">
            {profile.name}
          </h1>
          <p
            className="fade-up mt-6 max-w-2xl text-2xl leading-9 text-[color:var(--forest)] sm:text-3xl sm:leading-10"
            style={{ animationDelay: "90ms" }}
          >
            {profile.tagline}
          </p>
          <p
            className="fade-up mt-6 max-w-2xl text-base leading-8 text-[color:var(--muted)] sm:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            {profile.intro}
          </p>
          <div
            className="fade-up mt-9 flex flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "230ms" }}
          >
            <a
              href="#projects"
              className="rounded-lg bg-[color:var(--ink)] px-5 py-3 text-center text-sm font-semibold text-white shadow-soft transition hover:bg-[color:var(--forest)]"
            >
              查看项目
            </a>
            <a
              href="#timeline"
              className="rounded-lg border border-[color:var(--line)] bg-white/75 px-5 py-3 text-center text-sm font-semibold text-[color:var(--ink)] backdrop-blur transition hover:border-[color:var(--forest)] hover:text-[color:var(--forest)]"
            >
              成长时间线
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
