import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { agents } from "@/data/agents";
import { getFactions } from "@/data/factions";

export const metadata: Metadata = {
  title: "Factions",
  description: "Faction index skeleton for the ZZZ Character Hub.",
};

export default function FactionsPage() {
  const factions = getFactions();

  return (
    <div className="px-5 pb-24 pt-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="World"
          title="Factions"
          description="Placeholder faction pages — linked agents listed under each group."
        />
        <div className="space-y-8">
          {factions.map((faction) => {
            const members = agents.filter((a) => a.faction === faction.name);
            return (
              <section key={faction.id} className="border border-white/10 p-6 md:p-8">
                <h2 className="font-[family-name:var(--font-display)] text-3xl uppercase text-white">
                  {faction.name}
                </h2>
                <p className="mt-3 max-w-2xl text-white/50">{faction.blurb}</p>
                <ul className="mt-6 flex flex-wrap gap-3">
                  {members.map((member) => (
                    <li key={member.slug}>
                      <Link
                        href={`/agents/${member.slug}`}
                        className="border border-white/15 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/70 transition hover:border-white/40 hover:text-white"
                      >
                        {member.codename}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
