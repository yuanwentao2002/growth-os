import { profile } from "@/data/profile";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="能力"
      title="技术能力与个人纪律的现实组合。"
      description="当前的能力地图有意保持宽度：学习工具，训练身体，提升语言，并做出更稳定的选择。"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profile.skills.map((skill) => (
          <article
            key={skill.title}
            className="rounded-lg border border-[color:var(--line)] bg-white/82 p-6 shadow-sm transition hover:-translate-y-1 hover:border-[color:var(--forest)] hover:shadow-soft"
          >
            <h3 className="text-lg font-semibold text-[color:var(--ink)]">{skill.title}</h3>
            <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{skill.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
