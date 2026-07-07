import { profile } from "@/data/profile";
import { Section } from "./Section";

export function Timeline() {
  return (
    <Section
      id="timeline"
      eyebrow="成长时间线"
      title="从基础能力走向更开阔的全球路径。"
      tone="white"
    >
      <div className="relative">
        <div className="absolute left-4 top-3 hidden h-[calc(100%-1.5rem)] w-px bg-[color:var(--line)] md:block" />
        <div className="space-y-5">
          {profile.timeline.map((item) => (
            <article
              key={item.period}
              className="relative grid gap-4 rounded-lg border border-[color:var(--line)] bg-white p-6 shadow-sm md:grid-cols-[160px_1fr]"
            >
              <div className="flex items-center gap-4">
                <span className="hidden h-8 w-8 rounded-full border border-[color:var(--brass)] bg-white md:block" />
                <p className="text-sm font-semibold text-[color:var(--brass)]">{item.period}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[color:var(--ink)]">{item.title}</h3>
                <p className="mt-3 text-base leading-8 text-[color:var(--muted)]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
