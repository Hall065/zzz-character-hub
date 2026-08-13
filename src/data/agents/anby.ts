import type { Agent } from "@/types/agent";

const base = "/agents/anby";

/**
 * Competitive notes primarily from Prydwen (updated Patch 2.0 / teams 2.5).
 * Lore from ZZZ Wiki + official intros. Arts from Wiki Media.
 */
export const anby: Agent = {
  slug: "anby",
  codename: "Anby",
  fullName: "Anby Demara",
  number: "04",
  faction: "Cunning Hares",
  rank: "A",
  attribute: "Electric",
  specialty: "Stun",
  tagline: "Target confirmed. Commencing the operation.",
  summary:
    "A free A-Rank Electric Stun Agent — often called Stun Anby to separate her from Soldier 0. Her job is simple and sharp: dump Daze fast, open stun windows, then get out of the way for your DPS.",
  featured: true,
  latest: true,
  theme: {
    primary: "#b6ff4a",
    secondary: "#e8ffb8",
    background: "#070e08",
    accent: "#d6ff3d",
    muted: "#7f9a72",
    particles: "sparks",
    motion: "sharp",
  },
  media: {
    portrait: `${base}/portrait.png`,
    icon: `${base}/icon.png`,
    circleIcon: `${base}/circle-icon.png`,
    agentFocus: `${base}/agent-focus.png`,
    agentId: `${base}/agent-id.png`,
    mindscapeDisc: `${base}/mindscape/default.png`,
    card: `${base}/introduction.png`,
    combat: `${base}/in-game.png`,
    city: `${base}/in-game-city.png`,
    introduction: `${base}/introduction.png`,
    // Signal Search GIF on wiki is only 400×300 — use Dynamic Wallpaper MP4 instead.
    heroBackground: `${base}/birthday-2026.png`,
    heroBackgroundVideo: `${base}/dynamic-wallpaper.mp4`,
    heroCharacter: `${base}/portrait.png`,
    wikiMediaUrl: "https://zenless-zone-zero.fandom.com/wiki/Anby_Demara/Media",
  },
  sources: {
    prydwen: "https://www.prydwen.gg/zenless/characters/anby-demara",
    wiki: "https://zenless-zone-zero.fandom.com/wiki/Anby_Demara",
    wikiLore: "https://zenless-zone-zero.fandom.com/wiki/Anby_Demara/Lore",
    wikiMedia: "https://zenless-zone-zero.fandom.com/wiki/Anby_Demara/Media",
  },
  review: {
    tier: "T3",
    roleLabel: "Support / Stun",
    updated: "Prydwen · Patch 2.0 (teams 2.5) · 14 Jun 2026",
    summary:
      "Simple yet effective stunner you get at the start of the game. Easy combos, strong Daze for her cost, and surprisingly usable personal damage — especially at M6. Outclassed by premium stun options like Qingyi, but remains a solid budget stunner for Electric and F2P team cores.",
    pros: [
      "Very easy combos with high Daze potential and a simple on-fielder loop",
      "Strong Energy generation; can funnel Energy to other Electric Agents (M4)",
      "Gets stronger against aggressive enemies via Dodge Counter",
      "Acceptable personal damage for a Stun Agent, especially at M6",
      "She's free",
    ],
    cons: [
      "Little AoE unless enemies are stacked",
      "Almost no team buffs/debuffs compared to modern Stun Agents",
      "Easily replaced once you pull stronger stun options",
    ],
  },
  playstyle: {
    overview:
      "Core Passive Fluctuating Voltage is the whole gameplan: after Basic Attack hit 3, land Thunderbolt / Special / EX Special for up to +64% Daze. Prefer EX Special when you have 60 Energy, then immediately Thunderbolt.",
    comboWithEnergy: [
      "Basic P1",
      "Basic P2",
      "Basic P3",
      "EX Special: Lightning Bolt",
      "Basic Attack: Thunderbolt",
    ],
    comboWithoutEnergy: [
      "Basic P1",
      "Basic P2",
      "Basic P3",
      "Hold Basic → Thunderbolt",
    ],
    tips: [
      "Use Ultimate outside stun windows to create more stun opportunities",
      "Dodge Counter whenever possible — Extra Energy with Additional Ability up",
      "Defensive Assist + Assist Follow-Up is never wasted for faster stuns",
      "Keep Additional Ability active (same Attribute or Faction teammate)",
      "Regular Special is usually skipped — Thunderbolt is better",
    ],
  },
  skills: [
    {
      id: "core",
      kind: "core",
      name: "Core Passive — Fluctuating Voltage",
      description:
        "Launch Basic Attack: Thunderbolt, Special Attack, or EX Special after the 3rd hit of Anby's Basic Attack for extra Daze (up to 64% at higher Core levels).",
      media: `${base}/skills/thunderbolt.gif`,
    },
    {
      id: "additional",
      kind: "additional",
      name: "Additional Ability — Parallel Connection",
      description:
        "When another squadmate shares Attribute or Faction: Dodge Counter grants extra Energy (can trigger every 5s).",
      media: `${base}/skills/thunderclap.gif`,
    },
    {
      id: "na",
      kind: "normal",
      name: "Basic Attack — Turbo Volt",
      description:
        "Up to 4 slashes. Hits 1–3 deal Physical DMG; hit 4 deals Electric DMG.",
      media: `${base}/skills/turbo-volt.gif`,
    },
    {
      id: "thunderbolt",
      kind: "normal",
      name: "Basic Attack — Thunderbolt",
      description:
        "After Basic hit 3, hold or briefly pause then press Basic. Downward Electric strike with raised Anti-Interrupt. Key Daze tool with Core Passive.",
      media: `${base}/skills/thunderbolt.gif`,
    },
    {
      id: "ex",
      kind: "ex",
      name: "EX Special — Lightning Bolt",
      description:
        "60 Energy. Powerful upward Electric slash. Faster startup after Basic P3 or Thunderbolt. Best Daze burst when Core Passive is primed.",
      media: `${base}/skills/lightning-bolt.gif`,
    },
    {
      id: "sp",
      kind: "special",
      name: "Special Attack — Fork Lightning",
      description:
        "Upward Electric slash. Faster after Basic P3 / Thunderbolt. Usually outclassed by Thunderbolt in the standard loop.",
      media: `${base}/skills/fork-lightning.gif`,
    },
    {
      id: "chain",
      kind: "chain",
      name: "Chain Attack — Electro Engine",
      description:
        "Powerful upward slash in a small area for massive Electric DMG. Invulnerable during cast.",
      media: `${base}/skills/electro-engine.gif`,
    },
    {
      id: "ult",
      kind: "ultimate",
      name: "Ultimate — Overdrive Engine",
      description:
        "At max Decibel: upward slash into falling attacks for massive Electric DMG. Strong for opening extra stun windows.",
      media: `${base}/skills/overdrive-engine.gif`,
    },
    {
      id: "dodge",
      kind: "dodge",
      name: "Dodge Counter — Thunderclap",
      description:
        "After Perfect Dodge, slash forward for Electric DMG. Pairs with Additional Ability Energy refund.",
      media: `${base}/skills/thunderclap.gif`,
    },
    {
      id: "assist",
      kind: "assist",
      name: "Defensive Assist — Flash / Follow-Up — Lightning Whirl",
      description:
        "Flash parries for massive Daze. Lightning Whirl spins after Defensive Assist for Electric DMG.",
      media: `${base}/skills/lightning-whirl.gif`,
    },
  ],
  mindscapes: [
    {
      level: 1,
      title: "Rapid Charge Mode",
      effect:
        "When Basic Attack hit 4 connects, Energy Generation Rate +12% for 30s.",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 2,
      title: "Precision Discharge",
      effect:
        "Thunderbolt vs Stunned enemies: +30% DMG. EX Special vs non-Stunned: +10% Daze.",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 3,
      title: "Well-Disciplined",
      effect: "Basic / Assist / Dodge / Special / Chain Lv. +2",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 4,
      title: "Conducting Charge",
      effect:
        "On Chain or Ultimate, off-field Electric Agents recover Energy (scales with Anby's Energy Gen).",
      background: `${base}/mindscape/full.png`,
    },
    {
      level: 5,
      title: "Street Experience",
      effect: "Basic / Assist / Dodge / Special / Chain Lv. +2",
      background: `${base}/mindscape/full.png`,
    },
    {
      level: 6,
      title: "Charging Field",
      effect:
        "EX Special grants Charge stacks. Consuming stacks on Basic/Dash massively boosts that hit's DMG.",
      background: `${base}/mindscape/full.png`,
    },
  ],
  build: {
    wEngines: [
      {
        tier: "best",
        name: "Hellfire Gears",
        rarity: 5,
        image: "/items/w-engines/hellfire-gears.png",
        dazeScore: "103.72%",
        dmgScore: "94.00%",
        note: "Prydwen #1 — Koleda's signature. Energy Regen + Impact stacks from EX Special. Safe best-in-slot for Stun Anby.",
      },
      {
        tier: "f2p",
        name: "Steam Oven",
        rarity: 4,
        image: "/items/w-engines/steam-oven.png",
        dazeScore: "101.55%",
        dmgScore: "88.85%",
        note: "Craftable F2P. Huge short-term Daze via Impact from Energy. Strong openers / Shiyu; weaker sustained DA.",
      },
      {
        tier: "f2p",
        name: "Precious Fossilized Core",
        rarity: 4,
        image: "/items/w-engines/precious-fossilized-core.png",
        dazeScore: "101.05%",
        dmgScore: "88.85%",
        note: "Craftable. Shines in Deadly Assault vs high-HP targets. Often rivals S-ranks there.",
      },
      {
        tier: "recommended",
        name: "The Restrained",
        rarity: 5,
        image: "/items/w-engines/the-restrained.png",
        dazeScore: "100.00%",
        dmgScore: "100.00%",
        note: "Lycaon's signature. More personal DMG, slightly less specialized Daze than Hellfire Gears.",
      },
      {
        tier: "signature",
        name: "Demara Battery Mark II",
        rarity: 4,
        image: "/items/w-engines/demara-battery-mark-ii.png",
        dazeScore: "93.00%",
        dmgScore: "103.26%",
        note: "Her signature — great personal DMG / Energy, but Prydwen prefers higher-Daze engines for Stun duty.",
      },
    ],
    driveDiscs: [
      {
        rank: 1,
        pieces: 4,
        name: "King of the Summit",
        image: "/items/drive-discs/king-of-the-summit.png",
        note: "New best Stun 4pc. Needs ~50% CRIT Rate. Team CRIT DMG buff on EX / Chain. Pair 2pc Shockstar or Swing Jazz.",
      },
      {
        rank: 2,
        pieces: 4,
        name: "Astral Voice",
        image: "/items/drive-discs/astral-voice.png",
        note: "Best generalist support 4pc — Quick Assist DMG amp. Pair Summit / Shockstar / Swing Jazz 2pc.",
      },
      {
        rank: 3,
        pieces: 4,
        name: "Proto Punk",
        image: "/items/drive-discs/proto-punk.png",
        note: "Niche if you land Perfect Assists often and already have Astral Voice elsewhere.",
      },
      {
        rank: 4,
        pieces: 4,
        name: "Shockstar Disco",
        image: "/items/drive-discs/shockstar-disco.png",
        note: "Highest raw Daze 4pc, but Prydwen usually prefers supportive 4pc + Shockstar 2pc instead.",
      },
      {
        pieces: 2,
        name: "Swing Jazz",
        image: "/items/drive-discs/swing-jazz.png",
        note: "Recommended 2pc flex for Energy Regen.",
      },
      {
        pieces: 2,
        name: "Shockstar Disco",
        image: "/items/drive-discs/shockstar-disco.png",
        note: "Recommended 2pc flex for Impact / Daze.",
      },
    ],
    mainStats: [
      "Disk 4: CRIT Rate% ≥ CRIT DMG%",
      "Disk 5: Electric DMG% > ATK%",
      "Disk 6: Impact",
    ],
    substats: ["CRIT Rate = CRIT DMG", "ATK%", "PEN = ATK"],
    priority: "Impact > Energy / CRIT (for Summit) > ATK%",
    skillPriority: [
      "Special Attack",
      "Basic Attack",
      "Chain Attack",
      "Dodge",
      "Assist",
    ],
    endgameStats: [
      "Impact 169–190+",
      "CRIT Rate 50%+ (King of the Summit)",
      "CRIT DMG 100–120%+ (optional)",
      "ATK 1700–2000+ (optional)",
      "HP 9500+ · DEF 800+",
    ],
  },
  teams: [
    {
      id: "syn-harumasa",
      name: "Synergy — Harumasa F2P Stun",
      members: [
        { name: "Harumasa", icon: "/agents/shared/harumasa-icon.png" },
        { slug: "anby", name: "Anby", icon: `${base}/icon.png` },
        { name: "Qingyi (premium alt)", icon: "/agents/shared/qingyi-icon.png" },
      ],
      why: "Prydwen: Anby is Harumasa's best F2P stun partner when you lack Qingyi — fast Daze, Shock anomaly, acceptable personal damage.",
    },
    {
      id: "syn-zhu",
      name: "Synergy — Zhu Yuan budget stun",
      members: [
        { name: "Zhu Yuan", icon: "/agents/shared/zhu-yuan-icon.png" },
        { slug: "anby", name: "Anby", icon: `${base}/icon.png` },
        { name: "Nicole", icon: "/agents/shared/nicole-icon.png" },
      ],
      why: "Quick Daze fills Zhu Yuan downtime. Solid Qingyi replacement for F2P / early account Zhu Yuan cores.",
    },
    {
      id: "syn-nicole",
      name: "Demara Duo",
      members: [
        { slug: "anby", name: "Anby", icon: `${base}/icon.png` },
        { name: "Nicole", icon: "/agents/shared/nicole-icon.png" },
        { name: "DPS flex" },
      ],
      why: "Same faction Additional Abilities. Anby Energy + Nicole Ether shred amplify whoever your DPS is.",
    },
  ],
  lore: [
    {
      id: "l1",
      order: 1,
      title: "Soldier 0",
      summary: "Captain of Silver Squad.",
      body: "Before the Fall of the Old Capital, Anby was Soldier 0 — captain of the Defense Force Obsidian Division's Silver Squad. The unit was built from replicas: loyal, powerful, replaceable. As Soldier 0 she was the best of them — obedient enough to die on command.",
    },
    {
      id: "l2",
      order: 2,
      title: "Sisters",
      summary: "Replicas as family.",
      body: "The replicas saw each other as sisters. When command tried to keep only one and dispose of the rest, Anby deliberately failed tests so the whole squad would still be needed. The night before a suicide mission meant to wipe them out, injured Harin (Soldier 11) was swapped out — Anby took her place.",
    },
    {
      id: "l3",
      order: 3,
      title: "The Throat",
      summary: "Disobedience as love.",
      body: "She survived the slaughter and was ordered to kill Soldier 11. Instead she slit her own throat so command would be forced to keep Harin. Her body was dumped by the Old Capital ruins — where Nicole Demara found her.",
    },
    {
      id: "l4",
      order: 4,
      title: "Cunning Hares",
      summary: "A new surname.",
      body: "Nicole took her in as the first member of Gentle House / Cunning Hares and gave her the Demara name. Memory damage from the injury left blank history; Anby Demara only exists after joining Nicole.",
    },
    {
      id: "l5",
      order: 5,
      title: "Echoes",
      summary: "Remembering Silver Squad.",
      body: "When Silver Squad memories returned, she asked Nicole about Soldier 11 — now an exemplary Obol Squad soldier. Anby chose to leave her be, afraid their shared past would only become a weight.",
    },
    {
      id: "l6",
      order: 6,
      title: "Now",
      summary: "Movies & hamburgers.",
      body: "Calm, combat-obsessed, socially offline. She treats movies like field manuals and swears by hamburgers for protein, carbs, greens, taste, and price. Official line: \"Target confirmed. Commencing the operation.\"",
    },
  ],
  relationships: [
    {
      name: "Nicole Demara",
      label: "Adoptive family",
      icon: "/agents/shared/nicole-icon.png",
      note: "Found her by the Old Capital ruins, gave her a name, and built the Cunning Hares around that bond.",
    },
    {
      name: "Soldier 11",
      label: "Replica sister",
      icon: "/agents/shared/soldier-11-icon.png",
      note: "Harin — the sister Anby refused to kill. Now Obol Squad. Anby keeps her distance on purpose.",
    },
    {
      name: "Soldier 0 — Anby",
      label: "Alternate self",
      icon: "/agents/shared/soldier-0-anby-icon.png",
      note: "S-Rank Defense Force variant. Same past, different path — Prydwen treats Stun Anby as the free A-Rank counterpart.",
    },
    {
      agentSlug: "ellen",
      name: "Ellen",
      label: "Roster link",
      icon: "/agents/shared/ellen-icon.png",
      note: "Placeholder social link inside this hub until more Cunning Hares / Electric agents are added.",
    },
  ],
  gallery: [
    {
      id: "g-intro",
      label: "Introduction",
      kind: "promo",
      src: `${base}/introduction.png`,
    },
    {
      id: "g-portrait",
      label: "Portrait",
      kind: "portrait",
      src: `${base}/portrait.png`,
    },
    {
      id: "g-combat",
      label: "Combat",
      kind: "combat",
      src: `${base}/in-game.png`,
    },
    {
      id: "g-city",
      label: "City",
      kind: "city",
      src: `${base}/in-game-city.png`,
    },
    {
      id: "g-mindscape",
      label: "Mindscape Full",
      kind: "promo",
      src: `${base}/mindscape/full.png`,
    },
    {
      id: "g-bday-2025",
      label: "Birthday 2025",
      kind: "promo",
      src: `${base}/birthday-2025.png`,
    },
    {
      id: "g-bday-2026",
      label: "Birthday 2026",
      kind: "promo",
      src: `${base}/birthday-2026.png`,
    },
    {
      id: "g-ridu",
      label: "Ridu Close-Up",
      kind: "splash",
      src: `${base}/ridu-closeup.png`,
    },
    {
      id: "g-hoyolab",
      label: "HoYoLAB Announcement",
      kind: "promo",
      src: `${base}/hoyolab-announcement.png`,
    },
    {
      id: "g-va",
      label: "VA Announcement",
      kind: "promo",
      src: `${base}/va-announcement.png`,
    },
    {
      id: "g-select",
      label: "Selection Menu",
      kind: "animation",
      src: `${base}/selection-menu.gif`,
    },
    {
      id: "g-signal",
      label: "Signal Search",
      kind: "animation",
      src: `${base}/signal-search.gif`,
    },
    {
      id: "g-demo",
      label: "Short Demo",
      kind: "animation",
      src: `${base}/short-demo.gif`,
    },
  ],
};
