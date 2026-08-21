import type { Agent } from "@/types/agent";

const base = "/agents/grace";

/**
 * Competitive notes primarily from Prydwen (Patch 2.5 · 29 Jul 2026).
 * Lore from ZZZ Wiki + official intros. Arts from Wiki Media.
 * No Short Demo / ID plate on wiki — transition uses Selection Menu; hero uses typography.
 */
export const grace: Agent = {
  slug: "grace",
  codename: "Grace",
  fullName: "Grace Howard",
  number: "18",
  faction: "Belobog Heavy Industries",
  rank: "S",
  attribute: "Electric",
  specialty: "Anomaly",
  tagline: "Such sharp and strong lines, truly beautiful... Can I open you up and take a look?",
  summary:
    "Standard S-Rank Electric Anomaly — Belobog Lead Tech who treats machines like children. Build Zap on Physical Basics, spend on grenade Specials for Shock, then Pulse Ultimates into Ablooms after Potential. Flexible carry or Disorder partner; cheap to skill, hungry for premium teammates.",
  featured: false,
  latest: false,
  theme: {
    primary: "#b6ff4a",
    secondary: "#d6ff3d",
    background: "#070e08",
    accent: "#9dff2a",
    muted: "#8b9bb0",
    particles: "sparks",
    motion: "sharp",
  },
  media: {
    portrait: `${base}/portrait.png`,
    icon: `${base}/icon.png`,
    circleIcon: `${base}/circle-icon.png`,
    agentFocus: `${base}/agent-focus.png`,
    mindscapeDisc: `${base}/mindscape/default.png`,
    card: `${base}/introduction.png`,
    combat: `${base}/in-game.png`,
    city: `${base}/in-game-city.png`,
    introduction: `${base}/introduction.png`,
    heroBackground: `${base}/birthday-2026.png`,
    heroBackgroundVideo: `${base}/dynamic-wallpaper.mp4`,
    heroCharacter: `${base}/portrait.png`,
    wikiMediaUrl:
      "https://zenless-zone-zero.fandom.com/wiki/Grace_Howard/Media",
  },
  sources: {
    prydwen: "https://www.prydwen.gg/zenless/characters/grace-howard",
    wiki: "https://zenless-zone-zero.fandom.com/wiki/Grace_Howard",
    wikiLore: "https://zenless-zone-zero.fandom.com/wiki/Grace_Howard/Lore",
    wikiMedia: "https://zenless-zone-zero.fandom.com/wiki/Grace_Howard/Media",
  },
  review: {
    tier: "T2",
    roleLabel: "Anomaly DPS",
    updated: "Prydwen · Patch 2.5 · 29 Jul 2026",
    summary:
      "Electric Anomaly with Zap → Special spend loops and Potential Pulse Ablooms. Fast in-and-out Shock application; strong Disorder flex. Standard-banner friendly, but meta teams lean on limited supports and she's often a replacement when those are missing.",
    pros: [
      "Quick in-and-out rotations with optional extended field time",
      "Big Electric Anomaly application — strong Shock / Disorder enabler",
      "No limited W-Engine required; Skills are cheap because Anomaly carries damage",
    ],
    cons: [
      "Specials / Ultimate step her back — positioning can get messy",
      "Outside Disorder, re-applying Shock doesn't raise damage by itself",
      "Needs multiple limited partners to hit today's endgame bar; often outclassed in her own niches",
    ],
  },
  playstyle: {
    overview:
      "Physical Basics build Zap (max 8) → Special / EX spends Zap for Electric Buildup. Ultimate dumps Pulse + Zap; building Zap burns Pulse and primes Abloom grenades. Bread-and-butter: B1–B3 → Special → B4 → Special.",
    comboWithEnergy: [
      "B1 → B2 → B3 → EX Special: Supercharged Obstruction Removal",
      "B4 → EX Special (full Zap again)",
      "Ultimate: Demolition Blast when Decibels ready (pre-spend Zap first)",
      "Hold Special: Obstruction Removal - Cycle in stun for rapid Zap / Ablooms",
    ],
    comboWithoutEnergy: [
      "B1 → B2 → B3 → Special: Obstruction Removal",
      "B4 → Special",
      "Dodge Counter: Violation Penalty → auto B4 Zap dump",
      "Side-input Basic to reposition without dropping the string",
    ],
    tips: [
      "Basics aren't interrupted by Special / EX / Dash / Dodge — string resumes mid-combo",
      "Spend Zap before Ultimate so you keep the free 8 Zap from Ult",
      "Ablooms scale off whatever Anomaly is active — time them on the strongest one",
      "Additional Ability buffs next Shock instance after EX (stacks 2) — Shock teams love it",
      "Potential Enhanced Zap: consuming Zap grants Electric DMG buff (up to 30% at max Potential)",
    ],
  },
  skills: [
    {
      id: "core",
      kind: "core",
      name: "Core Passive — Pre-Driven Needle",
      description:
        "Physical Basic / Dash hits build Zap (max 8). Max Zap Special / EX consumes all stacks for a large Electric Anomaly Buildup bonus.",
      media: `${base}/skills/tutorial-1.gif`,
    },
    {
      id: "additional",
      kind: "additional",
      name: "Additional Ability — Tech Support Dept.",
      description:
        "With same Attribute / Faction (Potential also unlocks Anomaly allies): EX hit buffs the next Shock on that target (stacks 2). Potential: consuming Zap grants Enhanced Zap Electric DMG.",
      media: `${base}/skills/mechanics-3.gif`,
    },
    {
      id: "na",
      kind: "normal",
      name: "Basic Attack — High-Pressure Spike",
      description:
        "Up to 4 hits mixing Physical and Electric. Drag to side-step Basics. String resumes after Special / Dodge interrupts.",
      media: `${base}/skills/mechanics-4.gif`,
    },
    {
      id: "ex",
      kind: "ex",
      name: "EX Special — Supercharged Obstruction Removal",
      description:
        "Aerial double grenade (massive Electric). Max Zap adds Vortex Cluster pull. Primary Zap spend when Energy ≥ 40.",
      media: `${base}/skills/mechanics-3.gif`,
    },
    {
      id: "sp",
      kind: "special",
      name: "Special — Obstruction Removal / Cycle",
      description:
        "Grenade spend for Zap. With Pulse, hold for Cycle — rapid grenades that generate Zap and trigger Ablooms.",
      media: `${base}/skills/tutorial-1.gif`,
    },
    {
      id: "chain",
      kind: "chain",
      name: "Chain Attack — Collaborative Construction",
      description:
        "Three air grenades then strafe detonation for massive Electric DMG / Anomaly.",
      media: `${base}/short-demo.gif`,
    },
    {
      id: "ult",
      kind: "ultimate",
      name: "Ultimate — Demolition Blast - Beware",
      description:
        "Custom grenade splits into four. Grants 8 Zap + 25 Pulse — starts the Abloom cycle.",
      media: `${base}/skills/mechanics-4.gif`,
    },
    {
      id: "dodge",
      kind: "dodge",
      name: "Dodge Counter — Violation Penalty",
      description:
        "Grenade then auto Basic 4 — instant full Zap reload after Perfect Dodge.",
      media: `${base}/skills/mechanics-3.gif`,
    },
    {
      id: "assist",
      kind: "assist",
      name: "Assist — Rapid Risk / Counter Volt Needle",
      description:
        "Evasive Assist (1 point). Follow-Up bullet hail + grenade for Electric DMG.",
      media: `${base}/skills/tutorial-1.gif`,
    },
  ],
  mindscapes: [
    {
      level: 1,
      title: "Recharge Chamber",
      effect:
        "Basic Attack hit 4: squad gains 0.25 Energy per proc (max 2 Energy per move).",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 2,
      title: "Lightning Piercer",
      effect:
        "Grenade hit on Basic / Special / EX: −8.5% Electric RES and Electric Anomaly Buildup RES for 8s.",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 3,
      title: "Chief Mechanic",
      effect: "Basic / Assist / Dodge / Special / Chain Lv. +2",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 4,
      title: "Burst Capacitor",
      effect:
        "EX Special: 6 Charge stacks. Basic / Dash hits spend 1 for +20% Energy Generation Rate.",
      background: `${base}/mindscape/full.png`,
    },
    {
      level: 5,
      title: "Frosty Cold Iron Witch",
      effect: "Basic / Assist / Dodge / Special / Chain Lv. +2",
      background: `${base}/mindscape/full.png`,
    },
    {
      level: 6,
      title: "Detonation Trigger",
      effect:
        "Consuming full Zap on Special / EX: extra grenade + each grenade DMG to 200%.",
      background: `${base}/mindscape/full.png`,
    },
  ],
  build: {
    wEngines: [
      {
        tier: "signature",
        name: "Fusion Compiler",
        rarity: 5,
        image: "/items/w-engines/fusion-compiler.png",
        dmgScore: "100.00%",
        note: "Permanent signature — ATK + PEN, Anomaly Proficiency from EX casts. Prydwen top usage (~66%).",
      },
      {
        tier: "best",
        name: "Timeweaver",
        rarity: 5,
        dmgScore: "102.47%",
        note: "Yanagi signature — Electric Buildup + AP / Disorder when AP ≥ 375. Best limited stick for Electric Anomaly.",
      },
      {
        tier: "recommended",
        name: "Practiced Perfection",
        rarity: 5,
        dmgScore: "101.72%",
        note: "ATK + Anomaly Mastery — barely behind Timeweaver for Grace's Mastery scaling.",
      },
      {
        tier: "recommended",
        name: "Weeping Gemini",
        rarity: 4,
        dmgScore: "99.31%",
        note: "Best craftable A-Rank — ATK% + huge AP when the squad applies Anomalies.",
      },
      {
        tier: "recommended",
        name: "Electro-Lip Gloss",
        rarity: 4,
        dmgScore: "99.66%",
        note: "Battle pass Anomaly stick — strong when Anomaly is already up on the target.",
      },
    ],
    driveDiscs: [
      {
        rank: 1,
        pieces: 4,
        name: "Thunder Metal",
        image: "/items/drive-discs/thunder-metal.png",
        note: "Prydwen top — Combat ATK while Shocked. Best in mono Shock / Abloom teams; manage buildup during Shock.",
      },
      {
        rank: 2,
        pieces: 4,
        name: "Chaos Jazz",
        image: "/items/drive-discs/chaos-jazz.png",
        note: "AP 2pc + Electric / EX / Assist DMG. Strong Anomaly + EX focus when Thunder uptime is awkward.",
      },
      {
        rank: 3,
        pieces: 4,
        name: "Freedom Blues",
        note: "AP + Anomaly Buildup RES shred — classic Anomaly 4pc flex (often with Swing Jazz 2pc).",
      },
      {
        pieces: 2,
        name: "Freedom Blues",
        note: "Recommended 2pc flex for Anomaly Proficiency.",
      },
      {
        pieces: 2,
        name: "Puffer Electro",
        image: "/items/drive-discs/puffer-electro.png",
        note: "Recommended 2pc flex for Ult / Combat ATK.",
      },
      {
        pieces: 2,
        name: "Swing Jazz",
        image: "/items/drive-discs/swing-jazz.png",
        note: "Energy Regen 2pc — more EX Specials.",
      },
    ],
    mainStats: [
      "Disk 4: Anomaly Proficiency > ATK%",
      "Disk 5: PEN Ratio% > Electric DMG% ≥ ATK%",
      "Disk 6: Anomaly Mastery (or Energy Regen if EX starved)",
    ],
    substats: ["Anomaly Proficiency", "ATK%", "PEN > ATK"],
    priority: "AP > ATK% > PEN / Mastery",
    skillPriority: [
      "Special Attack",
      "Basic Attack",
      "Chain Attack",
      "Dodge",
      "Assist",
    ],
    endgameStats: [
      "ATK 2300–3000+",
      "Anomaly Proficiency 350–450+",
      "Anomaly Mastery 150–190+",
      "HP 9500+",
      "DEF 800+",
    ],
  },
  teams: [
    {
      id: "syn-disorder",
      name: "Disorder — Yuzuha flex",
      members: [
        { slug: "grace", name: "Grace", icon: `${base}/icon.png` },
        { name: "Yuzuha", icon: "/agents/ukinami-yuzuha/icon.png" },
        { name: "Burnice", icon: "/agents/burnice-white/icon.png" },
      ],
      why: "Prydwen calc team flavor — Yuzuha keeps Disorders rolling with huge buff value; second Anomaly (Burnice etc.) pairs with Grace Shock for Disorder / Abloom timing.",
    },
    {
      id: "syn-belobog",
      name: "Belobog — Koleda / Anton",
      members: [
        { slug: "grace", name: "Grace", icon: `${base}/icon.png` },
        { name: "Koleda", icon: "/agents/shared/koleda-icon.png" },
        { slug: "anton", name: "Anton", icon: "/agents/shared/anton-icon.png" },
      ],
      why: "Faction Additional Ability + familiar Belobog stun / battery. Accessible core when limited Anomaly supports aren't available.",
    },
    {
      id: "syn-shock",
      name: "Electric — Stun flex",
      members: [
        { slug: "grace", name: "Grace", icon: `${base}/icon.png` },
        { name: "Qingyi", icon: "/agents/shared/qingyi-icon.png" },
        { name: "Rina", icon: "/agents/shared/rina-icon.png" },
      ],
      why: "Classic Electric shock core — Qingyi stun windows for Ult / Cycle Ablooms; Rina PEN / Electric support.",
    },
  ],
  lore: [
    {
      id: "l1",
      order: 1,
      title: "Iron Witch",
      summary: "Milliliters only.",
      body: "Wrench, Screw, Gear, and Oil agree: she massages metal, tightens just right, thinks like a gearbox, and measures everything in precise milliliters — never \"a little.\"",
    },
    {
      id: "l2",
      order: 2,
      title: "Lead Tech",
      summary: "Belobog R&D.",
      body: "Eccentric machine-obsessed specialist behind Belobog's next-gen in-Hollow Smart Machinery. Nail gun, electric grenades, and acrobatics that dodge gunfire while she dismantles whatever catches her eye.",
    },
    {
      id: "l3",
      order: 3,
      title: "Sweet Pea",
      summary: "Adoptive sisters.",
      body: "Parents vanished in a Hollow. Khors Belobog adopted her — sister to Koleda. Only Grace can call the president \"Sweet Pea\" without eating a shin kick. She still believes Uncle Khors was innocent.",
    },
    {
      id: "l4",
      order: 4,
      title: "Roose Institute",
      summary: "Frosty Cold Iron Witch.",
      body: "Classmate Betty Brenda coined the moniker. Teachers called her the most exceptional student — nothing can hold her back. Obsession with machines made her antisocial with anything organic.",
    },
    {
      id: "l5",
      order: 5,
      title: "Her children",
      summary: "Greta, Friday, Hans.",
      body: "Built lighter mass-produce Smart Machinery from Khors' schematics — and nearly failed until Ether stimulation in a Hollow birthed Greta, who shielded her from Ethereals. Friday and Hans followed.",
    },
    {
      id: "l6",
      order: 6,
      title: "Now",
      summary: "Open you up?",
      body: "80% mad scientist, 10% tenderness, 10% business secrets. Terrifying sleep schedule. Soft spot for cute machines. Birthday: April 14th. Height: 170 cm.",
    },
  ],
  relationships: [
    {
      name: "Koleda Belobog",
      label: "Sweet Pea / sister",
      icon: "/agents/shared/koleda-icon.png",
      note: "Adoptive sister and Belobog president. Playful nickname privilege is Grace-only.",
    },
    {
      agentSlug: "anton",
      name: "Anton Ivanov",
      label: "Belobog coworker",
      icon: "/agents/shared/anton-icon.png",
      note: "Suspects her Electropulse module hides an Ether hamster. Wants one for Bro.",
    },
    {
      agentSlug: "ben",
      name: "Ben Bigger",
      label: "Belobog coworker",
      icon: "/agents/shared/ben-icon.png",
      note: "Finance vs. R&D under the same roof — ledgers and grenades.",
    },
    {
      name: "Greta / Friday / Hans",
      label: "Her children",
      note: "Smart Machinery she built and protects — Greta saved her in a Hollow.",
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
      label: "Selection (transition)",
      kind: "animation",
      src: `${base}/short-demo.gif`,
    },
  ],
};
