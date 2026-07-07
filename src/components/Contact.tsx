import { profile } from "@/data/profile";

export function Contact() {
  const optionalLinks = [
    profile.telegram ? { label: "Telegram", href: profile.telegram } : null,
    profile.x ? { label: "X", href: profile.x } : null
  ].filter(Boolean) as Array<{ label: string; href: string }>;

  return (
    <section id="contact" className="bg-[color:var(--ink)] py-20 text-white sm:py-24">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="mb-3 text-sm font-medium uppercase text-[#d4b16f]">联系</p>
            <h2 className="text-balance text-3xl font-semibold sm:text-4xl">
              欢迎围绕学习、协作和长期技术方向展开交流。
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
              一个简单、公开安全的联系方式入口，适合认真留言、技术交流和未来机会。
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-lg border border-white/18 bg-white px-5 py-4 text-sm font-semibold text-[color:var(--ink)] transition hover:bg-[#f3f0e8]"
            >
              {profile.email}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/18 px-5 py-4 text-sm font-semibold text-white transition hover:border-white/48"
            >
              GitHub
            </a>
            {optionalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/18 px-5 py-4 text-sm font-semibold text-white transition hover:border-white/48"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <footer className="mt-14 border-t border-white/12 pt-6 text-sm text-white/48">
          Copyright {new Date().getFullYear()} {profile.name}. 以专注、克制和长期行动构建。
        </footer>
      </div>
    </section>
  );
}
