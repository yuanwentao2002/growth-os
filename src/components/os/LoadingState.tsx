export function LoadingState() {
  return (
    <div className="grid gap-4">
      <div className="h-32 animate-pulse rounded-lg bg-white/70" />
      <div className="grid gap-4 md:grid-cols-3">
        <div className="h-28 animate-pulse rounded-lg bg-white/70" />
        <div className="h-28 animate-pulse rounded-lg bg-white/70" />
        <div className="h-28 animate-pulse rounded-lg bg-white/70" />
      </div>
    </div>
  );
}
