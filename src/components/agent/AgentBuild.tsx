import { MediaImage } from "@/components/ui/MediaImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { StaggerChildren } from "@/components/motion/StaggerChildren";
import type { Agent } from "@/types/agent";

export function AgentBuild({ agent }: { agent: Agent }) {
  const { build } = agent;

  return (
    <section id="build" className="scroll-mt-32 border-y border-white/5 bg-[#080b11] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Build"
            title="Loadout"
            description="W-Engines and Drive Discs with official icons from the wiki."
          />
        </ScrollReveal>

        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">
              W-Engine
            </h3>
            <StaggerChildren className="space-y-3">
              {build.wEngines.map((engine) => (
                <div
                  key={`${engine.tier}-${engine.name}`}
                  className="flex gap-4 border border-white/10 p-4"
                >
                  <MediaImage
                    src={engine.image}
                    alt={engine.name}
                    label="W-Engine"
                    aspect="square"
                    tone={agent.theme.background}
                    className="h-20 w-20 shrink-0 border-white/10"
                    objectFit="contain"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-300/80">
                      {engine.tier} · {"★".repeat(engine.rarity)}
                      {engine.dazeScore ? ` · Daze ${engine.dazeScore}` : ""}
                      {engine.dmgScore ? ` · DMG ${engine.dmgScore}` : ""}
                    </p>
                    <p className="mt-1 text-white">{engine.name}</p>
                    <p className="mt-1 text-sm text-white/45">{engine.note}</p>
                  </div>
                </div>
              ))}
            </StaggerChildren>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">
              Drive Discs
            </h3>
            <StaggerChildren className="space-y-3">
              {build.driveDiscs.map((disc) => (
                <div
                  key={`${disc.rank ?? ""}-${disc.pieces}-${disc.name}`}
                  className="flex gap-4 border border-white/10 p-4"
                >
                  <MediaImage
                    src={disc.image}
                    alt={disc.name}
                    label="Disc"
                    aspect="square"
                    tone={agent.theme.background}
                    className="h-20 w-20 shrink-0 border-white/10"
                    objectFit="contain"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                      {disc.rank ? `#${disc.rank} · ` : ""}
                      {disc.pieces}pc
                    </p>
                    <p className="mt-2 text-lg text-white">{disc.name}</p>
                    <p className="mt-1 text-sm text-white/45">{disc.note}</p>
                  </div>
                </div>
              ))}
            </StaggerChildren>

            <ScrollReveal className="mt-6" y={32}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="border border-white/10 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                    Main Stats
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-white/70">
                    {build.mainStats.map((stat) => (
                      <li key={stat}>{stat}</li>
                    ))}
                  </ul>
                </div>
                <div className="border border-white/10 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                    Substats
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-white/70">
                    {build.substats.map((stat) => (
                      <li key={stat}>{stat}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal className="mt-4" y={28}>
              <div className="border border-dashed border-white/15 p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Priority
                </p>
                <p className="mt-2 font-[family-name:var(--font-display)] text-2xl uppercase text-white">
                  {build.priority}
                </p>
              </div>
            </ScrollReveal>

            {build.skillPriority?.length ? (
              <ScrollReveal className="mt-4" y={28}>
                <div className="border border-white/10 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                    Skill Priority
                  </p>
                  <ol className="mt-3 flex flex-wrap gap-2">
                    {build.skillPriority.map((skill, i) => (
                      <li
                        key={skill}
                        className="border border-white/15 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/70"
                      >
                        {i + 1}. {skill}
                      </li>
                    ))}
                  </ol>
                </div>
              </ScrollReveal>
            ) : null}

            {build.endgameStats?.length ? (
              <ScrollReveal className="mt-4" y={28}>
                <div className="border border-white/10 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                    Endgame Stat Targets
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-white/65">
                    {build.endgameStats.map((stat) => (
                      <li key={stat}>{stat}</li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
