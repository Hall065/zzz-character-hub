import { AgentCard } from "@/components/agents/AgentCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggeredGrid } from "@/components/ui/StaggeredGrid";
import type { Agent } from "@/types/agent";
import Link from "next/link";

export function LatestAgents({ agents }: { agents: Agent[] }) {
  return (
    <section id="latest" className="scroll-mt-20 px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Drop"
          title="Latest Agents"
          description="Newest entries in the data layer — still placeholder content."
        />
        <StaggeredGrid
          columns={3}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {agents.map((agent, index) => (
            <AgentCard key={agent.slug} agent={agent} index={index} />
          ))}
        </StaggeredGrid>
        <div className="mt-16 border border-dashed border-white/15 p-10 text-center">
          <p className="font-[family-name:var(--font-display)] text-3xl uppercase tracking-wide text-white">
            Explore
          </p>
          <p className="mx-auto mt-3 max-w-md text-white/50">
            Jump into the full roster and open any agent dossier.
          </p>
          <Link
            href="/agents"
            className="mt-6 inline-flex bg-white px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-black"
          >
            Enter hub
          </Link>
        </div>
      </div>
    </section>
  );
}
