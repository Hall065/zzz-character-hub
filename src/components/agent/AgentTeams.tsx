import Link from "next/link";
import { MediaImage } from "@/components/ui/MediaImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { StaggerChildren } from "@/components/motion/StaggerChildren";
import { getAgentBySlug } from "@/data/agents";
import type { Agent } from "@/types/agent";

export function AgentTeams({ agent }: { agent: Agent }) {
  return (
    <section id="teams" className="scroll-mt-32 px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Teams"
            title="Recommended Teams"
            description="Synergy notes from competitive sources — icons from the wiki."
          />
        </ScrollReveal>
        <StaggerChildren className="space-y-8" y={48}>
          {agent.teams.map((team) => (
            <article key={team.id} className="border border-white/10 p-6">
              <h3 className="font-[family-name:var(--font-display)] text-2xl uppercase text-white">
                {team.name}
              </h3>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {team.members.map((member, i) => {
                  const known = member.slug
                    ? getAgentBySlug(member.slug)
                    : undefined;
                  const thumb =
                    member.icon ??
                    known?.media?.icon ??
                    known?.media?.card ??
                    known?.media?.portrait;
                  const content = (
                    <>
                      <MediaImage
                        src={thumb}
                        alt={member.name}
                        label={member.name}
                        aspect="square"
                        tone={known?.theme.background ?? "#111"}
                        objectFit="contain"
                        className="border-white/10"
                      />
                      <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                        {member.name}
                      </p>
                    </>
                  );

                  return (
                    <div key={`${team.id}-${member.name}-${i}`} className="flex items-center gap-3">
                      {i > 0 ? (
                        <span className="font-mono text-white/25">───</span>
                      ) : null}
                      {member.slug ? (
                        <Link
                          href={`/agents/${member.slug}`}
                          className="w-28 transition hover:opacity-90"
                        >
                          {content}
                        </Link>
                      ) : (
                        <div className="w-28">{content}</div>
                      )}
                    </div>
                  );
                })}
              </div>
              <p className="mt-5 max-w-2xl text-sm text-white/50">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                  Why this team works ·{" "}
                </span>
                {team.why}
              </p>
            </article>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
