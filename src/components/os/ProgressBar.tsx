type ProgressBarProps = {
  value: number;
  label?: string;
};

export function ProgressBar({ value, label }: ProgressBarProps) {
  const normalized = Math.max(0, Math.min(100, value));

  return (
    <div>
      {label ? (
        <div className="mb-2 flex items-center justify-between text-xs text-[color:var(--muted)]">
          <span>{label}</span>
          <span>{normalized}%</span>
        </div>
      ) : null}
      <div className="h-2 overflow-hidden rounded-full bg-[rgba(17,24,39,0.08)]">
        <div
          className="h-full rounded-full bg-[color:var(--forest)] transition-all"
          style={{ width: `${normalized}%` }}
        />
      </div>
    </div>
  );
}
