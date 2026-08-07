import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { Agent } from "@/types/agent";

export function AgentProfile({ agent }: { agent: Agent }) {
  return (
    <section id="profile" className="scroll-mt-32 px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Profile"
            title={agent.fullName}
            description={agent.summary}
          />
        </ScrollReveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Codename", agent.codename],
            ["Faction", agent.faction],
            ["Attribute", agent.attribute],
            ["Specialty", agent.specialty],
            ["Rank", agent.rank],
            ["Role", agent.review?.roleLabel ?? agent.specialty],
          ].map(([label, value]) => (
            <ScrollReveal key={label} y={36}>
              <div className="border border-white/10 bg-white/[0.02] p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
                  {label}
                </p>
                <p className="mt-3 text-lg text-white">{value}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {agent.sources ? (
          <ScrollReveal className="mt-8" y={24}>
            <div className="flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-[0.18em]">
              {agent.sources.prydwen ? (
                <a
                  href={agent.sources.prydwen}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-white/15 px-3 py-2 text-white/55 transition hover:border-white/40 hover:text-white"
                >
                  Prydwen guide ↗
                </a>
              ) : null}
              {agent.sources.wikiLore ? (
                <a
                  href={agent.sources.wikiLore}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-white/15 px-3 py-2 text-white/55 transition hover:border-white/40 hover:text-white"
                >
                  Wiki lore ↗
                </a>
              ) : null}
              {agent.sources.wikiMedia ? (
                <a
                  href={agent.sources.wikiMedia}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-white/15 px-3 py-2 text-white/55 transition hover:border-white/40 hover:text-white"
                >
                  Wiki media ↗
                </a>
              ) : null}
            </div>
          </ScrollReveal>
        ) : null}
      </div>
    </section>
  );
}
