import type { Agent } from "@/types/agent";

export const miyabi: Agent = {
  slug: "miyabi",
  codename: "Miyabi",
  fullName: "Hoshimi Miyabi",
  number: "01",
  faction: "Hollow Special Operations Section 6",
  rank: "S",
  attribute: "Ice",
  specialty: "Anomaly",
  tagline: "The Void Hunter of New Eridu.",
  summary:
    "Placeholder bio — Chief of Section 6. Cold precision, ice anomaly kits, and a presence that owns the hero frame.",
  featured: false,
  latest: false,
  theme: {
    primary: "#7ec8ff",
    secondary: "#e8f4ff",
    background: "#071018",
    accent: "#c9a227",
    muted: "#8aa4b8",
    particles: "ice",
    motion: "smooth",
  },
  skills: [
    {
      id: "na",
      kind: "normal",
      name: "Normal Attack — Placeholder",
      description: "Basic attack sequence placeholder. Swap with real kit text later.",
      stats: { dmg: "—", daze: "—", energy: "—" },
    },
    {
      id: "sp",
      kind: "special",
      name: "Special Attack — Placeholder",
      description: "Special attack placeholder description.",
      stats: { dmg: "—", energy: "—" },
    },
    {
      id: "ex",
      kind: "ex",
      name: "EX Special — Placeholder",
      description: "EX Special placeholder description.",
      stats: { dmg: "—", energy: "—" },
    },
    {
      id: "chain",
      kind: "chain",
      name: "Chain Attack — Placeholder",
      description: "Chain attack placeholder description.",
    },
    {
      id: "ult",
      kind: "ultimate",
      name: "Ultimate — Placeholder",
      description: "Ultimate placeholder description.",
    },
    {
      id: "core",
      kind: "core",
      name: "Core Passive — Placeholder",
      description: "Core passive placeholder description.",
    },
    {
      id: "assist",
      kind: "assist",
      name: "Assist — Placeholder",
      description: "Assist placeholder description.",
    },
  ],
  build: {
    wEngines: [
      {
        tier: "best",
        name: "Signature W-Engine (Placeholder)",
        rarity: 5,
        note: "Best-in-slot placeholder.",
      },
      {
        tier: "signature",
        name: "Alt Signature (Placeholder)",
        rarity: 5,
        note: "Strong alternative placeholder.",
      },
      {
        tier: "recommended",
        name: "F2P Option (Placeholder)",
        rarity: 4,
        note: "Budget recommendation placeholder.",
      },
    ],
    driveDiscs: [
      { pieces: 4, name: "4pc Set A (Placeholder)", note: "Primary set." },
      { pieces: 2, name: "2pc Set B (Placeholder)", note: "Flex set." },
    ],
    mainStats: ["ATK%", "Ice DMG", "CRIT Rate / CRIT DMG"],
    substats: ["CRIT Rate", "CRIT DMG", "ATK%", "PEN"],
    priority: "CRIT > ATK% > PEN",
  },
  teams: [
    {
      id: "team-01",
      name: "Team 01 — Placeholder",
      members: [
        { slug: "miyabi", name: "Miyabi" },
        { slug: "ellen", name: "Ellen" },
        { slug: "jane", name: "Jane" },
      ],
      why: "Short explanation of why this team works — replace with real synergy notes.",
    },
  ],
  lore: [
    {
      id: "l1",
      order: 1,
      title: "Childhood",
      summary: "Early years placeholder.",
      body: "Expand this lore beat later. Keep the timeline interactive.",
    },
    {
      id: "l2",
      order: 2,
      title: "Section 6",
      summary: "Joining Hollow Special Ops.",
      body: "Placeholder story block for Section 6.",
    },
    {
      id: "l3",
      order: 3,
      title: "Hollow Incident",
      summary: "A defining operation.",
      body: "Placeholder story block for a major Hollow event.",
    },
    {
      id: "l4",
      order: 4,
      title: "Now",
      summary: "Present day.",
      body: "Placeholder for current status and role in New Eridu.",
    },
  ],
  relationships: [
    {
      agentSlug: "ellen",
      name: "Ellen",
      label: "Ally",
      note: "Relationship note placeholder.",
    },
    {
      agentSlug: "jane",
      name: "Jane",
      label: "Contact",
      note: "Relationship note placeholder.",
    },
  ],
  gallery: [
    { id: "g1", label: "Portrait", kind: "portrait" },
    { id: "g2", label: "Splash Art", kind: "splash" },
    { id: "g3", label: "Combat", kind: "combat" },
    { id: "g4", label: "Promo", kind: "promo" },
  ],
};
