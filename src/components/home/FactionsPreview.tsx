import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggeredGrid } from "@/components/ui/StaggeredGrid";
import type { Faction } from "@/data/factions";

export function FactionsPreview({ factions }: { factions: Faction[] }) {
  return (
    <section id="factions" className="scroll-mt-20 border-y border-white/5 bg-[#080b11] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="World"
          title="Factions"
          description="Skeleton faction strip — each tile links to the factions index."
        />
        <StaggeredGrid columns={3} className="grid gap-4 md:grid-cols-3">
          {factions.map((faction, i) => (
            <Link
              key={faction.id}
              href="/factions"
              className="group border border-white/10 bg-white/[0.02] p-6 transition hover:border-white/25 hover:bg-white/[0.04]"
            >
              <p className="font-mono text-[11px] tracking-[0.25em] text-white/35">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl uppercase tracking-wide text-white">
                {faction.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/50">{faction.blurb}</p>
            </Link>
          ))}
        </StaggeredGrid>
      </div>
    </section>
  );
}
