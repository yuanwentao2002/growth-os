import { profile } from "@/data/profile";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="项目"
      title="用小型公开作品承载更长期的个人转变。"
      tone="white"
    >
      <div className="grid gap-5 md:grid-cols-2">
        {profile.projects.map((project) => (
          <article
            key={project.title}
            className="rounded-lg border border-[color:var(--line)] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <h3 className="text-xl font-semibold text-[color:var(--ink)]">{project.title}</h3>
              <span className="w-fit rounded-lg border border-[color:var(--line)] px-3 py-1 text-xs font-medium text-[color:var(--forest)]">
                {project.status}
              </span>
            </div>
            <p className="mt-4 text-base leading-8 text-[color:var(--muted)]">
              {project.description}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
