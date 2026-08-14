import { LandingHero } from "@/components/home/LandingHero";
import { agents } from "@/data/agents";

export default function HomePage() {
  return <LandingHero agents={agents} />;
}
