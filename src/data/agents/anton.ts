import type { Agent } from "@/types/agent";

const base = "/agents/anton";

/**
 * Competitive notes primarily from Prydwen (build/teams Patch 1.5 / 2.5).
 * Lore from ZZZ Wiki + official intros. Arts from Wiki Media.
 */
export const anton: Agent = {
  slug: "anton",
  codename: "Anton",
  fullName: "Anton Ivanov",
  number: "04",
  faction: "Belobog Heavy Industries",
  rank: "A",
  attribute: "Electric",
  specialty: "Attack",
  tagline: "Tough job? I got this!",
  summary:
    "A-Rank Electric Attack DPS from Belobog Heavy Industries. He lives in Burst Mode — EX Special spins up the drill, basics dump Electric DMG while Energy drains, and every 4 crits can retrigger Shock. Highest ceiling among launch A-Rank Attack agents when Shock stays up.",
  featured: false,
  latest: false,
  theme: {
    primary: "#ff8a3d",
    secondary: "#ffd29a",
    background: "#120a06",
    accent: "#ffb020",
    muted: "#9a7a62",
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
    heroBackground: `${base}/birthday-2026.png`,
    heroBackgroundVideo: `${base}/dynamic-wallpaper.mp4`,
    heroCharacter: `${base}/portrait.png`,
    wikiMediaUrl:
      "https://zenless-zone-zero.fandom.com/wiki/Anton_Ivanov/Media",
  },
  sources: {
    prydwen: "https://www.prydwen.gg/zenless/characters/anton",
    wiki: "https://zenless-zone-zero.fandom.com/wiki/Anton_Ivanov",
    wikiLore: "https://zenless-zone-zero.fandom.com/wiki/Anton_Ivanov/Lore",
    wikiMedia: "https://zenless-zone-zero.fandom.com/wiki/Anton_Ivanov/Media",
  },
  review: {
    tier: "T3",
    roleLabel: "Crit DPS / Attack",
    updated: "Prydwen · Patch 1.5 (teams 2.5) · 19 Aug 2026",
    summary:
      "Launch A-Rank Electric Attack with a unique Shock-retrigger loop in Burst Mode. Huge personal damage potential for his rarity when Shock is maintained, but extremely Energy-hungry and thin outside Burst. Still a Bro.",
    pros: [
      "Unique Additional Ability retriggers Shock every 0.5s after 4 crits in Burst — elite A-Rank ceiling",
      "Strong Mindscapes: M1 extends Burst via Energy refund; M4 gives team CRIT Rate on Chain/Ultimate",
      "Straightforward on-field Burst loop once Energy and Shock are set up",
      "Flexible CRIT-focused W-Engine options beyond his signature",
    ],
    cons: [
      "Damage heavily tied to Shock uptime — needs Grace / Electric anomaly support",
      "One of the most Energy-reliant kits in the game; feels weak outside Burst Mode",
      "Limited premium team options without S-Rank stun / support pieces",
    ],
  },
  playstyle: {
    overview:
      "Bank Energy, EX Special into Burst Mode, then spend the window on Burst Basics / Dodge Counters / Quick Assists while Shock is active. Additional Ability Teamwork fires extra Shock DMG every 4 crits. Exit when Energy empties, swap off to rebuild.",
    comboWithEnergy: [
      "EX Special: Smash the Horizon, Bro! (enter Burst)",
      "Basic Attack: Enthusiastic Drills (Burst) — extend drill / piledriver holds",
      "Weave Dodge Counter: Overload Drill or Quick Assist: Protective Drill",
      "Chain / Ultimate when available (M4 CRIT Rate window)",
    ],
    comboWithoutEnergy: [
      "Build Energy off-field / with supports",
      "Basic Attack: Enthusiastic Drills (Physical setup)",
      "Special: Spin, Bro! only if needed — prefer saving for EX",
    ],
    tips: [
      "Keep an enemy Shocked for Thunder Metal ATK% and Additional Ability value",
      "Burst Mode consumes Energy on hit — don't enter without a real damage window",
      "Astra Yao Quick Assists pair extremely well with Anton's high Assist multipliers",
      "M1 Energy on Drill hits is the biggest comfort unlock for Burst uptime",
      "Hold / mash during Burst Basic 2–3 to extend drill and piledriver hits",
    ],
  },
  skills: [
    {
      id: "core",
      kind: "core",
      name: "Core Passive — Brothers in Arms!",
      description:
        "Pile Driver Attacks gain skill DMG; Drill Attacks gain a larger skill DMG bonus. Core levels also feed CRIT Rate and Base ATK.",
      media: `${base}/skills/enthusiastic-drills-burst.gif`,
    },
    {
      id: "additional",
      kind: "additional",
      name: "Additional Ability — Teamwork",
      description:
        "With a same Attribute or Faction ally: while in Burst Mode, every 4 critical hits make the next hit vs Shocked enemies deal extra Shock DMG (45% of original, once per 0.5s).",
      media: `${base}/skills/explosive-drill.gif`,
    },
    {
      id: "na",
      kind: "normal",
      name: "Basic Attack — Enthusiastic Drills",
      description:
        "Up to 4 mixed attacks dealing Physical DMG. Hit 4 is a Piledriver Attack.",
      media: `${base}/skills/enthusiastic-drills.gif`,
    },
    {
      id: "na-burst",
      kind: "normal",
      name: "Basic Attack — Enthusiastic Drills (Burst Mode)",
      description:
        "Up to 3 Electric mixed attacks. Hold / mash during the 2nd Drill and 3rd Piledriver to extend duration. Primary Burst DPS tool.",
      media: `${base}/skills/enthusiastic-drills-burst.gif`,
    },
    {
      id: "ex",
      kind: "ex",
      name: "EX Special — Smash the Horizon, Bro!",
      description:
        "Line of Piledriver Attacks for massive Electric DMG, then enter Burst Mode. Burst lasts until Energy is depleted; hits in Burst keep consuming Energy.",
      media: `${base}/skills/smash-the-horizon.gif`,
    },
    {
      id: "sp",
      kind: "special",
      name: "Special Attack — Spin, Bro! / Explosive Drill",
      description:
        "Spin, Bro! is a Piledriver line for Electric DMG. In Burst, Explosive Drill replaces it with a stronger Piledriver.",
      media: `${base}/skills/spin-bro.gif`,
    },
    {
      id: "chain",
      kind: "chain",
      name: "Chain Attack — Go Go Go!",
      description:
        "Wide Piledriver slam for massive Electric DMG. Invulnerable during cast. Pairs with M4 team CRIT Rate.",
      media: `${base}/skills/go-go-go.gif`,
    },
    {
      id: "ult",
      kind: "ultimate",
      name: "Ultimate — Go Go Go Go Go!",
      description:
        "At max Decibel: large-area Piledriver for massive Electric DMG. Invulnerable. Same M4 CRIT Rate trigger as Chain.",
      media: `${base}/skills/ultimate.gif`,
    },
    {
      id: "dodge",
      kind: "dodge",
      name: "Dodge Counter — Retaliation / Overload Drill",
      description:
        "Retaliation punches for Physical DMG after Perfect Dodge. In Burst, Overload Drill is a full Electric Drill Attack instead.",
      media: `${base}/skills/overload-drill.gif`,
    },
    {
      id: "assist",
      kind: "assist",
      name: "Assist — Iron Wrist / Limit Burst / Protective Drill",
      description:
        "Iron Wrist parries for massive Daze. Limit Burst Follow-Up drills into a Piledriver. In Burst, Quick Assist becomes Protective Drill.",
      media: `${base}/skills/limit-burst.gif`,
    },
  ],
  mindscapes: [
    {
      level: 1,
      title: "Warm-Up Exercises",
      effect:
        "When Drill Attack hits, gain extra Energy (up to 5 Energy per skill use). Biggest Burst-uptime unlock.",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 2,
      title: "State of Flow",
      effect:
        "Entering Burst via EX grants a Shield equal to 7.5% max HP. Reapplies on combat enter / switch-in during Burst (15s CD). Clears when Burst ends.",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 3,
      title: "Rotational Training",
      effect: "Basic / Assist / Dodge / Special / Chain Lv. +2",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 4,
      title: "Everyone Get Fired Up!",
      effect:
        "On Chain or Ultimate, all squad members gain +10% CRIT Rate for 12s.",
      background: `${base}/mindscape/full.png`,
    },
    {
      level: 5,
      title: "Jack of All Trades",
      effect: "Basic / Assist / Dodge / Special / Chain Lv. +2",
      background: `${base}/mindscape/full.png`,
    },
    {
      level: 6,
      title: "Break the Limit",
      effect:
        "Piledriver crits stack +4% DMG (max 6) for 30s on Burst Basics and Overload Drill. Retriggers refresh duration.",
      background: `${base}/mindscape/full.png`,
    },
  ],
  build: {
    wEngines: [
      {
        tier: "best",
        name: "Heartstring Nocturne",
        rarity: 5,
        image: "/items/w-engines/heartstring-nocturne.png",
        dmgScore: "105.84%",
        note: "Prydwen #1 stat stick — huge unconditional CRIT Rate / CRIT DMG even if Fire RES shred is wasted.",
      },
      {
        tier: "recommended",
        name: "Zanshin Herb Case",
        rarity: 5,
        image: "/items/w-engines/zanshin-herb-case.png",
        dmgScore: "102.61%",
        note: "Near-permanent CRIT Rate + CRIT DMG package; strong all-around Attack option.",
      },
      {
        tier: "recommended",
        name: "The Brimstone",
        rarity: 5,
        image: "/items/w-engines/the-brimstone.png",
        dmgScore: "100.00%",
        note: "Soldier 11 signature. ATK stacks from Basics / Dash / Dodge Counter — fits Anton's Burst basic loop.",
      },
      {
        tier: "f2p",
        name: "Starlight Engine",
        rarity: 4,
        image: "/items/w-engines/starlight-engine.png",
        dmgScore: "92.96%",
        note: "Best accessible F2P Attack engine — ATK after Dodge Counter / Quick Assist.",
      },
      {
        tier: "signature",
        name: "Drill Rig - Red Axis",
        rarity: 4,
        image: "/items/w-engines/drill-rig-red-axis.png",
        dmgScore: "86.56%",
        note: "His signature — Energy Regen helps Burst uptime, but Prydwen ranks pure CRIT sticks higher for raw damage.",
      },
      {
        tier: "f2p",
        name: "Street Superstar",
        rarity: 4,
        image: "/items/w-engines/street-superstar.png",
        dmgScore: "93.26%",
        note: "Niche F2P when you chain into Ultimates often; weaker in non-burst rotations.",
      },
    ],
    driveDiscs: [
      {
        rank: 1,
        pieces: 4,
        name: "Thunder Metal",
        image: "/items/drive-discs/thunder-metal.png",
        note: "Best Electric set. 10% Electric DMG + 28% combat ATK while any enemy is Shocked. Pair Woodpecker / Hormone / Puffer 2pc.",
      },
      {
        rank: 2,
        pieces: 4,
        name: "Puffer Electro",
        image: "/items/drive-discs/puffer-electro.png",
        note: "Burst / Ultimate-focused alternative when you Ult every stun window.",
      },
      {
        rank: 3,
        pieces: 4,
        name: "Woodpecker Electro",
        image: "/items/drive-discs/woodpecker-electro.png",
        note: "CRIT Rate 2pc + combat ATK stacks from Basic / Dodge Counter / EX crits.",
      },
      {
        pieces: 2,
        name: "Woodpecker Electro",
        image: "/items/drive-discs/woodpecker-electro.png",
        note: "Recommended 2pc flex for CRIT Rate.",
      },
      {
        pieces: 2,
        name: "Hormone Punk",
        image: "/items/drive-discs/hormone-punk.png",
        note: "Recommended 2pc flex for ATK%.",
      },
      {
        pieces: 2,
        name: "Puffer Electro",
        image: "/items/drive-discs/puffer-electro.png",
        note: "Recommended 2pc flex for PEN Ratio.",
      },
    ],
    mainStats: [
      "Disk 4: CRIT Rate% ≥ CRIT DMG%",
      "Disk 5: Electric DMG%",
      "Disk 6: ATK%",
    ],
    substats: ["CRIT Rate = CRIT DMG", "ATK%", "PEN = ATK"],
    priority: "CRIT > ATK% > PEN / Energy comfort",
    skillPriority: [
      "Chain Attack",
      "Basic Attack",
      "Special Attack",
      "Assist",
      "Dodge",
    ],
    endgameStats: [
      "ATK 2300–2800+",
      "CRIT Rate 70–100%",
      "CRIT DMG 120–160%+",
      "HP 9000+ · DEF 800+",
    ],
  },
  teams: [
    {
      id: "syn-grace-rina",
      name: "Classic Shock — Grace / Rina",
      members: [
        { slug: "anton", name: "Anton", icon: `${base}/icon.png` },
        { name: "Grace", icon: "/agents/shared/grace-icon.png" },
        { name: "Rina", icon: "/agents/shared/rina-icon.png" },
      ],
      why: "Grace keeps Shock rolling for Additional Ability + Thunder Metal. Rina extends Shock and buffs Electric / PEN. Launch Belobog-friendly core.",
    },
    {
      id: "syn-stun",
      name: "Stun window — Trigger / Qingyi",
      members: [
        { slug: "anton", name: "Anton", icon: `${base}/icon.png` },
        { name: "Trigger", icon: "/agents/shared/trigger-icon.png" },
        { name: "Qingyi", icon: "/agents/shared/qingyi-icon.png" },
      ],
      why: "Prydwen: Trigger or Qingyi open long stun windows and share Attribute for Additional Ability while Anton dumps Burst damage.",
    },
    {
      id: "syn-astra",
      name: "Support flex — Astra / Nicole",
      members: [
        { slug: "anton", name: "Anton", icon: `${base}/icon.png` },
        { name: "Astra Yao", icon: "/agents/shared/astra-icon.png" },
        { name: "Nicole", icon: "/agents/shared/nicole-icon.png" },
      ],
      why: "Astra Quick Assists feed Protective Drill value; Nicole DEF shred / M6 CRIT Rate. Generalist premium supports for any Shock partner.",
    },
  ],
  lore: [
    {
      id: "l1",
      order: 1,
      title: "Belobog senior",
      summary: "Handpicked by Khors.",
      body: "Anton is a senior onsite project manager at Belobog Heavy Industries — one of Koleda's trusted aides and a pick of former president Khors Belobog. Official line: if the job is too heavy, leave it to him.",
    },
    {
      id: "l2",
      order: 2,
      title: "Passion & slogans",
      summary: "Loudest voice on site.",
      body: "Trust impressions call him the one who shouts the loudest slogans in a fight — second only to his bro. Keywords: Passion, Bond, Bro. He has your back even if the Proxy walks a dark path.",
    },
    {
      id: "l3",
      order: 3,
      title: "Talking to Bro",
      summary: "The jackhammer answers.",
      body: "Anton constantly talks to his jackhammer. \"Whaddaya think, Bro?\" — \"Vroom vroom vroom—\" — \"I see, I see! You still got it, Bro!\" Intel notes the tool may be tied to former colleagues.",
    },
    {
      id: "l4",
      order: 4,
      title: "Night shift trials",
      summary: "He took every challenge.",
      body: "After setting brutal training tasks that crushed the crew's confidence, Anton secretly finished them all overnight rather than watch them fail. He became the one who accepted every trial — then thanked Bro for reminding him real ones don't complain.",
    },
    {
      id: "l5",
      order: 5,
      title: "Second-best driller",
      summary: "Who's first?",
      body: "Belle notes he claims to be the second-best driller in the company. Wise figures the heavy drill machine is first — Anton has been heard saying he has to win next time against it.",
    },
    {
      id: "l6",
      order: 6,
      title: "Now",
      summary: "Ready to go.",
      body: "Energetic, reliable, sharp-tongued but soft-hearted — he can't say no to people in need. Official intro: \"Tough job? I got this!\" Birthday: May 2nd. Height: 190 cm.",
    },
  ],
  relationships: [
    {
      name: "Koleda Belobog",
      label: "President / boss",
      icon: "/agents/koleda-belobog/icon.png",
      note: "Trusted aide. He runs her jobs loud, loyal, and always ready to go.",
    },
    {
      name: "Grace Howard",
      label: "Belobog coworker",
      icon: "/agents/shared/grace-icon.png",
      note: "Faction partner and Shock enabler — the kit synergy that makes Anton's Additional Ability sing.",
    },
    {
      name: "Ben Bigger",
      label: "Belobog coworker",
      icon: "/agents/ben-bigger/icon.png",
      note: "Fellow Belobog heavy — same worksite energy, different role on the crew.",
    },
    {
      name: "Bro (Jackhammer)",
      label: "Best friend",
      note: "Not an Agent — still the most important voice in Anton's earpiece. Vroom means yes.",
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
