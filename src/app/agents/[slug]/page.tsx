import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AgentBuild } from "@/components/agent/AgentBuild";
import { AgentGallery } from "@/components/agent/AgentGallery";
import { AgentHero } from "@/components/agent/AgentHero";
import { AgentLore } from "@/components/agent/AgentLore";
import { AgentMindscapes } from "@/components/agent/AgentMindscapes";
import { AgentNav } from "@/components/agent/AgentNav";
import { AgentProfile } from "@/components/agent/AgentProfile";
import { AgentRelationships } from "@/components/agent/AgentRelationships";
import { AgentReview } from "@/components/agent/AgentReview";
import { AgentSkills } from "@/components/agent/AgentSkills";
import { AgentTeams } from "@/components/agent/AgentTeams";
import { getAgentBySlug, getAgentSlugs } from "@/data/agents";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAgentSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  if (!agent) return { title: "Agent" };
  return {
    title: agent.codename,
    description: agent.tagline,
  };
}

export default async function AgentPage({ params }: Props) {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  if (!agent) notFound();

  return (
    <div
      style={
        {
          "--accent": agent.theme.accent,
          "--agent-primary": agent.theme.primary,
        } as React.CSSProperties
      }
    >
      <AgentHero agent={agent} />
      <AgentNav />
      <AgentProfile agent={agent} />
      <AgentReview agent={agent} />
      <AgentSkills agent={agent} />
      <AgentMindscapes agent={agent} />
      <AgentBuild agent={agent} />
      <AgentTeams agent={agent} />
      <AgentLore agent={agent} />
      <AgentRelationships agent={agent} />
      <AgentGallery agent={agent} />
    </div>
  );
}
