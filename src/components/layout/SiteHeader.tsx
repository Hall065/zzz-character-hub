import Link from "next/link";

const links = [
  { href: "/agents", label: "Agents" },
  { href: "/factions", label: "Factions" },
  { href: "/news", label: "Updates" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#07090d]/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-[family-name:var(--font-display)] text-lg uppercase tracking-[0.18em] text-white">
            ZZZ
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/45 group-hover:text-white/70">
            Character Hub
          </span>
        </Link>
        <nav className="flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/55 transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
