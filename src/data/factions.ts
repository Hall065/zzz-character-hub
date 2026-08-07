import { getAllFactions } from "@/data/agents";

export type Faction = {
  id: string;
  name: string;
  blurb: string;
};

const blurbs: Record<string, string> = {
  "Hollow Special Operations Section 6":
    "Elite Hollow response unit. Placeholder faction copy.",
  "Criminal Investigation Special Response Team":
    "Public Security specialists. Placeholder faction copy.",
  "Victoria Housekeeping Co.":
    "Housekeeping with teeth. Placeholder faction copy.",
  "Cunning Hares":
    "Nicole's merry band of odd-job Proxies and Agents. Placeholder faction copy.",
};

export function getFactions(): Faction[] {
  return getAllFactions().map((name) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name,
    blurb: blurbs[name] ?? "Faction placeholder description.",
  }));
}
