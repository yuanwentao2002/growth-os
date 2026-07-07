import type { ReactNode } from "react";

type StatusBadgeProps = {
  children: ReactNode;
  tone?: "default" | "success" | "warning" | "muted";
};

export function StatusBadge({ children, tone = "default" }: StatusBadgeProps) {
  const className = {
    default: "border-[color:var(--line)] bg-white text-[color:var(--ink)]",
    success: "border-[rgba(24,63,54,0.18)] bg-[rgba(24,63,54,0.08)] text-[color:var(--forest)]",
    warning: "border-[rgba(155,122,67,0.2)] bg-[rgba(155,122,67,0.1)] text-[color:var(--brass)]",
    muted: "border-[color:var(--line)] bg-[color:var(--surface)] text-[color:var(--muted)]"
  }[tone];

  return (
    <span className={`inline-flex w-fit items-center rounded-lg border px-3 py-1 text-xs font-semibold ${className}`}>
      {children}
    </span>
  );
}
