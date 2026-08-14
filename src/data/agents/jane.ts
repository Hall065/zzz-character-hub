import type { Agent } from "@/types/agent";

export const jane: Agent = {
  slug: "jane",
  codename: "Jane",
  fullName: "Jane Doe",
  number: "02",
  faction: "Criminal Investigation Special Response Team",
  rank: "S",
  attribute: "Physical",
  specialty: "Anomaly",
  tagline: "Undercover sharpness with street-edge swagger.",
  summary:
    "Placeholder bio — Criminal Investigation specialist. Fast motion language, graffiti energy, pink-red identity.",
  featured: false,
  latest: true,
  theme: {
    primary: "#ff4d7a",
    secondary: "#ffd0dc",
    background: "#14070c",
    accent: "#ffb020",
    muted: "#b8929a",
    particles: "graffiti",
    motion: "sharp",
  },
  media: {
    portrait: "/agents/jane/portrait.png",
    icon: "/agents/jane/icon.png",
    circleIcon: "/agents/jane/circle-icon.png",
    combat: "/agents/jane/in-game.png",
    city: "/agents/jane/in-game-city.png",
    card: "/agents/jane/portrait.png",
    heroCharacter: "/agents/jane/portrait.png",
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
    mainStats: ["ATK%", "Physical DMG", "CRIT"],
    substats: ["CRIT Rate", "CRIT DMG", "ATK%", "PEN"],
    priority: "CRIT > ATK% > PEN",
  },
  teams: [
    {
      id: "team-01",
      name: "Team 01 — Placeholder",
      members: [
        { slug: "jane", name: "Jane" },
        { slug: "ellen", name: "Ellen" },
        { slug: "miyabi", name: "Miyabi" },
      ],
      why: "Synergy explanation placeholder.",
    },
  ],
  lore: [
    {
      id: "l1",
      order: 1,
      title: "Cover Identity",
      summary: "Who she pretends to be.",
      body: "Placeholder lore beat.",
    },
    {
      id: "l2",
      order: 2,
      title: "PubSec",
      summary: "Inside the investigation unit.",
      body: "Placeholder lore beat.",
    },
    {
      id: "l3",
      order: 3,
      title: "Now",
      summary: "Current assignment.",
      body: "Placeholder lore beat.",
    },
  ],
  relationships: [
    {
      agentSlug: "miyabi",
      name: "Miyabi",
      label: "Professional",
      note: "Relationship note placeholder.",
    },
  ],
  gallery: [
    { id: "g1", label: "Portrait", kind: "portrait" },
    { id: "g2", label: "Splash Art", kind: "splash" },
    { id: "g3", label: "Combat", kind: "combat" },
  ],
};
