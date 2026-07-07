import { profile } from "@/data/profile";
import { Section } from "./Section";

export function Notes() {
  return (
    <Section
      id="notes"
      eyebrow="写作 / 笔记"
      title="用短文让思考变得更清楚。"
      description="这里先保留写作入口，未来可以逐步沉淀真实文章和学习记录。"
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {profile.posts.map((post) => (
          <article
            key={post.title}
            className="rounded-lg border border-[color:var(--line)] bg-[color:var(--surface-strong)] p-7 shadow-sm"
          >
            <p className="text-sm font-medium text-[color:var(--rose)]">{post.meta}</p>
            <h3 className="mt-4 text-xl font-semibold text-[color:var(--ink)]">{post.title}</h3>
            <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">{post.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
