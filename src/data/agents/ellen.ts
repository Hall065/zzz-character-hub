import type { Agent } from "@/types/agent";

export const ellen: Agent = {
  slug: "ellen",
  codename: "Ellen",
  fullName: "Ellen Joe",
  number: "03",
  faction: "Victoria Housekeeping Co.",
  rank: "S",
  attribute: "Ice",
  specialty: "Attack",
  tagline: "Part-time shark. Full-time menace.",
  summary:
    "Placeholder bio — Deep-blue water identity, lazy cadence, sharp burst damage fantasy.",
  featured: false,
  latest: false,
  theme: {
    primary: "#3aa0ff",
    secondary: "#9fd0ff",
    background: "#050c16",
    accent: "#67e8f9",
    muted: "#7f97b0",
    particles: "water",
    motion: "fluid",
  },
  media: {
    portrait: "/agents/ellen/portrait.png",
    icon: "/agents/ellen/icon.png",
    circleIcon: "/agents/ellen/circle-icon.png",
    combat: "/agents/ellen/in-game.png",
    city: "/agents/ellen/in-game-city.png",
    card: "/agents/ellen/portrait.png",
    heroCharacter: "/agents/ellen/portrait.png",
  },
  skills: [
    {
      id: "na",
      kind: "normal",
      name: "Normal Attack — Placeholder",
      description: "Basic attack sequence placeholder.",
      stats: { dmg: "—", daze: "—", energy: "—" },
    },
    {
      id: "ex",
      kind: "ex",
      name: "EX Special — Placeholder",
      description: "EX Special placeholder description.",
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
    mainStats: ["ATK%", "Ice DMG", "CRIT"],
    substats: ["CRIT Rate", "CRIT DMG", "ATK%", "PEN"],
    priority: "CRIT > ATK% > PEN",
  },
  teams: [
    {
      id: "team-01",
      name: "Team 01 — Placeholder",
      members: [
        { slug: "ellen", name: "Ellen" },
        { slug: "miyabi", name: "Miyabi" },
        { slug: "jane", name: "Jane" },
      ],
      why: "Synergy explanation placeholder.",
    },
  ],
  lore: [
    {
      id: "l1",
      order: 1,
      title: "School Days",
      summary: "Between classes and commissions.",
      body: "Placeholder lore beat.",
    },
    {
      id: "l2",
      order: 2,
      title: "Victoria Housekeeping",
      summary: "On the job.",
      body: "Placeholder lore beat.",
    },
    {
      id: "l3",
      order: 3,
      title: "Now",
      summary: "Present day.",
      body: "Placeholder lore beat.",
    },
  ],
  relationships: [
    {
      agentSlug: "miyabi",
      name: "Miyabi",
      label: "Acquaintance",
      note: "Relationship note placeholder.",
    },
  ],
  gallery: [
    { id: "g1", label: "Portrait", kind: "portrait" },
    { id: "g2", label: "Splash Art", kind: "splash" },
    { id: "g3", label: "Combat", kind: "combat" },
  ],
};
