import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-white/5 bg-[#06080c]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-[family-name:var(--font-display)] text-xl uppercase tracking-[0.14em] text-white">
            ZZZ Character Hub
          </p>
          <p className="mt-2 max-w-md text-sm text-white/45">
            Fan showcase skeleton — placeholders only. Not affiliated with
            miHoYo / HoYoverse.
          </p>
        </div>
        <div className="flex gap-6 font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
          <Link href="/agents" className="hover:text-white">
            Agents
          </Link>
          <Link href="/factions" className="hover:text-white">
            Factions
          </Link>
          <Link href="/about" className="hover:text-white">
            About
          </Link>
        </div>
      </div>
    </footer>
  );
}
