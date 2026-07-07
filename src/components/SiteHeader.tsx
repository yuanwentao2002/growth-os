import { profile } from "@/data/profile";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/30 bg-white/72 backdrop-blur-xl">
      <nav className="section-shell flex h-16 items-center justify-between">
        <a href="#top" className="text-sm font-semibold text-[color:var(--ink)]">
          {profile.name}
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {profile.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-[color:var(--muted)] transition hover:text-[color:var(--ink)]"
            >
              {item.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="rounded-lg border border-[color:var(--line)] bg-white/80 px-4 py-2 text-sm font-medium text-[color:var(--ink)] shadow-sm transition hover:border-[color:var(--forest)] hover:text-[color:var(--forest)]"
        >
          联系
        </a>
      </nav>
    </header>
  );
}
