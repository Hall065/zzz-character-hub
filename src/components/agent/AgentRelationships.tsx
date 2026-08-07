import Link from "next/link";
import { MediaImage } from "@/components/ui/MediaImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { StaggerChildren } from "@/components/motion/StaggerChildren";
import { getAgentBySlug } from "@/data/agents";
import type { Agent } from "@/types/agent";

export function AgentRelationships({ agent }: { agent: Agent }) {
  return (
    <section id="relationships" className="scroll-mt-32 border-y border-white/5 bg-[#080b11] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Relationships"
            title="Connections"
            description="Lore links — hub routes when the agent exists locally."
          />
        </ScrollReveal>
        <StaggerChildren className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {agent.relationships.map((rel) => {
            const other = rel.agentSlug
              ? getAgentBySlug(rel.agentSlug)
              : undefined;
            const art =
              rel.icon ??
              other?.media?.card ??
              other?.media?.portrait ??
              other?.media?.icon;
            const card = (
              <>
                <MediaImage
                  src={art}
                  alt={rel.name}
                  label={rel.name}
                  aspect="wide"
                  tone={other?.theme.background ?? agent.theme.background}
                  objectFit="contain"
                />
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                  {rel.label}
                </p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-2xl uppercase text-white">
                  {rel.name}
                </p>
                <p className="mt-2 text-sm text-white/50">{rel.note}</p>
              </>
            );

            return rel.agentSlug ? (
              <Link
                key={`${rel.name}-${rel.agentSlug}`}
                href={`/agents/${rel.agentSlug}`}
                className="group border border-white/10 p-4 transition hover:border-white/25"
              >
                {card}
              </Link>
            ) : (
              <div key={rel.name} className="border border-white/10 p-4">
                {card}
              </div>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
