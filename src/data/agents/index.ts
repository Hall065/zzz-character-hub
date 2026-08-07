import type { Agent } from "@/types/agent";
import { anby } from "./anby";
import { ellen } from "./ellen";
import { jane } from "./jane";
import { miyabi } from "./miyabi";

export const agents: Agent[] = [anby, miyabi, jane, ellen];

export function getAgentBySlug(slug: string): Agent | undefined {
  return agents.find((agent) => agent.slug === slug);
}

export function getFeaturedAgents(): Agent[] {
  return agents.filter((agent) => agent.featured);
}

export function getLatestAgents(): Agent[] {
  return agents.filter((agent) => agent.latest);
}

export function getAgentsByFaction(faction: string): Agent[] {
  return agents.filter((agent) => agent.faction === faction);
}

export function getAllFactions(): string[] {
  return [...new Set(agents.map((agent) => agent.faction))];
}

export function getAgentSlugs(): string[] {
  return agents.map((agent) => agent.slug);
}
