import { AgentCard } from "@/components/agents/AgentCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggeredGrid } from "@/components/ui/StaggeredGrid";
import type { Agent } from "@/types/agent";
import Link from "next/link";

export function AgentsPreview({ agents }: { agents: Agent[] }) {
  return (
    <section id="agents" className="scroll-mt-20 px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Roster"
            title="Agents"
            description="Large artistic cards — hover for faction and combat tags. Click for the full vertical dossier."
            className="mb-0"
          />
          <Link
            href="/agents"
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/55 hover:text-white"
          >
            View all →
          </Link>
        </div>
        <StaggeredGrid
          columns={3}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {agents.map((agent, index) => (
            <AgentCard key={agent.slug} agent={agent} index={index} />
          ))}
        </StaggeredGrid>
      </div>
    </section>
  );
}
