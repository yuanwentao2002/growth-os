import { profile } from "@/data/profile";
import { Section } from "./Section";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="关于"
      title="有纪律地重建自己，从一个个系统开始。"
      description="这是一个克制、公开安全的个人主页，关注方向、能力、长期标准和真实行动。"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {profile.about.map((paragraph) => (
          <article
            key={paragraph}
            className="rounded-lg border border-[color:var(--line)] bg-[color:var(--surface)] p-7 shadow-sm"
          >
            <p className="text-base leading-8 text-[color:var(--muted)]">{paragraph}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
