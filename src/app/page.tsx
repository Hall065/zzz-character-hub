import { AgentsPreview } from "@/components/home/AgentsPreview";
import { FeaturedAgent } from "@/components/home/FeaturedAgent";
import { FactionsPreview } from "@/components/home/FactionsPreview";
import { LandingHero } from "@/components/home/LandingHero";
import { LatestAgents } from "@/components/home/LatestAgents";
import { HeroAccentCanvas } from "@/components/three/HeroAccentCanvas";
import { agents, getFeaturedAgents, getLatestAgents } from "@/data/agents";
import { getFactions } from "@/data/factions";

export default function HomePage() {
  const featured = getFeaturedAgents()[0] ?? agents[0];
  const latest = getLatestAgents();
  const factions = getFactions();

  return (
    <>
      <div className="relative">
        <LandingHero />
        <HeroAccentCanvas />
      </div>
      {featured ? <FeaturedAgent agent={featured} /> : null}
      <AgentsPreview agents={agents} />
      <FactionsPreview factions={factions} />
      <LatestAgents agents={latest.length ? latest : agents} />
    </>
  );
}
