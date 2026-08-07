import type { Metadata } from "next";
import { AgentGrid } from "@/components/agents/AgentGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { agents } from "@/data/agents";

export const metadata: Metadata = {
  title: "Agents",
  description: "Browse every agent in the ZZZ Character Hub roster.",
};

export default function AgentsPage() {
  return (
    <div className="px-5 pb-24 pt-28 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Roster"
          title="All Agents"
          description="Filter by attribute or specialty. Cards open the vertical dossier experience."
        />
        <AgentGrid agents={agents} />
      </div>
    </div>
  );
}
