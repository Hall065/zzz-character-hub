import type { Attribute, Rank, Specialty } from "@/types/agent";
import generated from "./roster.generated.json";

export type RosterAgent = {
  slug: string;
  codename: string;
  fullName: string;
  number: string;
  faction: string;
  rank: Rank;
  attribute: Attribute;
  specialty: Specialty;
  tagline: string;
  theme: {
    primary: string;
    secondary: string;
    background: string;
    accent: string;
    muted: string;
    particles: string;
    motion: string;
  };
  media: {
    introduction?: string;
    selectionMenu?: string;
    icon?: string;
    birthday?: string;
  };
  hasDossier: boolean;
  dossierSlug: string | null;
  /** ISO date (YYYY-MM-DD) from wiki releaseDate */
  releaseDate: string | null;
};

export const roster = generated as RosterAgent[];

export const ROSTER_ATTRIBUTES: Attribute[] = [
  "Physical",
  "Fire",
  "Ice",
  "Electric",
  "Ether",
  "Wind",
  "Frost",
  "Honed Edge",
  "Auric Ink",
  "Lumiflux",
];

export const ROSTER_SPECIALTIES: Specialty[] = [
  "Attack",
  "Stun",
  "Anomaly",
  "Support",
  "Defense",
  "Rupture",
];
