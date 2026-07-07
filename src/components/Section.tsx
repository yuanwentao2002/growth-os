import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
  tone?: "light" | "white";
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  tone = "light"
}: SectionProps) {
  return (
    <section
      id={id}
      className={tone === "white" ? "bg-white py-20 sm:py-28" : "py-20 sm:py-28"}
    >
      <div className="section-shell">
        <div className="mb-10 max-w-3xl sm:mb-14">
          <p className="mb-3 text-sm font-medium uppercase text-[color:var(--brass)]">
            {eyebrow}
          </p>
          <h2 className="text-balance text-3xl font-semibold text-[color:var(--ink)] sm:text-4xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-5 max-w-2xl text-base leading-8 text-[color:var(--muted)] sm:text-lg">
              {description}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
