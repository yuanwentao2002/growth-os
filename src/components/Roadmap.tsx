import { profile } from "@/data/profile";
import { Section } from "./Section";

export function Roadmap() {
  return (
    <Section
      id="roadmap"
      eyebrow="路线图"
      title="先建立稳定，再扩展半径。"
      description="这条路线从眼前的稳定开始，逐步转向更强的能力证明，最后走向海外学习和全球技术职业。"
      tone="white"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {profile.roadmap.map((step) => (
          <article
            key={step.horizon}
            className="rounded-lg border border-[color:var(--line)] bg-white p-7 shadow-sm"
          >
            <p className="text-sm font-semibold text-[color:var(--brass)]">{step.horizon}</p>
            <h3 className="mt-4 text-xl font-semibold text-[color:var(--ink)]">{step.title}</h3>
            <p className="mt-4 text-base leading-8 text-[color:var(--muted)]">
              {step.description}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
