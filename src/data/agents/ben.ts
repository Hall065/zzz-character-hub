import type { Agent } from "@/types/agent";

const base = "/agents/ben";

/**
 * Competitive notes primarily from Prydwen (Patch 2.6).
 * Lore from ZZZ Wiki + official intros. Arts from Wiki Media.
 */
export const ben: Agent = {
  slug: "ben",
  codename: "Ben",
  fullName: "Ben Bigger",
  number: "09",
  faction: "Belobog Heavy Industries",
  rank: "A",
  attribute: "Fire",
  specialty: "Defense",
  tagline: "I'm kind of a math nerd, but that doesn't stop me from beating on some thugs.",
  summary:
    "A-Rank Fire Defense Agent and Belobog's Head of Finance. DEF converts into ATK, EX Block Counters dump Fire damage, and his Core shield hands Fire / Belobog allies +16% CRIT Rate. Slow paws, sharp ledgers — best as an on-field bruiser with Orphie enabling the top teams.",
  featured: false,
  latest: false,
  theme: {
    primary: "#ff6b3d",
    secondary: "#ffb347",
    background: "#140805",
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
    heroBackground: `${base}/birthday-2025.png`,
    heroBackgroundVideo: `${base}/dynamic-wallpaper.mp4`,
    heroCharacter: `${base}/portrait.png`,
    wikiMediaUrl:
      "https://zenless-zone-zero.fandom.com/wiki/Ben_Bigger/Media",
  },
  sources: {
    prydwen: "https://www.prydwen.gg/zenless/characters/ben",
    wiki: "https://zenless-zone-zero.fandom.com/wiki/Ben_Bigger",
    wikiLore: "https://zenless-zone-zero.fandom.com/wiki/Ben_Bigger/Lore",
    wikiMedia: "https://zenless-zone-zero.fandom.com/wiki/Ben_Bigger/Media",
  },
  review: {
    tier: "T3",
    roleLabel: "Defense / Crit DPS",
    updated: "Prydwen · Patch 2.6 · 19 Aug 2026",
    summary:
      "Fire Defense who blocks, counters, shields the squad, and converts DEF into ATK. Works as a main bruiser more than a pure stunner. Tops out with Orphie; limited without premium partners, and his move speed is the slowest in the game.",
    pros: [
      "Team-wide DEF-scaling Shield on EX follow-up — unique among A-Rank Defense kits",
      "Additional Ability grants +16% CRIT Rate to Fire / Belobog allies while that Shield is up",
      "Synergizes hard with Koleda (improves her Ult / Enhanced Basics) and Orphie premium cores",
      "Block Counter loop is straightforward once Energy management clicks",
    ],
    cons: [
      "Slowest movement speed in the game — awkward to main-field around the map",
      "Weaker pure Daze than dedicated Stun Agents despite block tools",
      "Team pool that fully uses his kit is narrow without limited partners",
    ],
  },
  playstyle: {
    overview:
      "Build Energy on-field, EX into Blocking Stance, land Block Counters, then spend the follow-up for Core Shield + damage. Swap-cancel slow Basic 3. Bank Energy into stun windows for at least two full EX casts.",
    comboWithEnergy: [
      "EX Special: Cashflow Counter (block / counter)",
      "EX follow-up strike (Core Shield + team CRIT Rate)",
      "Weave Basics / Dodge Counters to rebuild Energy",
      "Chain / Ultimate in stun for primary burst",
    ],
    comboWithoutEnergy: [
      "Basic Attack: Debt Reconciliation (resource fuel — Physical)",
      "Dodge Counter: Accounts Settled for Fire Energy gen",
      "Special: Fiscal Fist only when you need a block without Energy",
    ],
    tips: [
      "Core Shield CRIT Rate only applies to his Core Passive shield — not any shield",
      "Prefer Dodge Counters over regular Special for Energy (Block Counter alone refunds nothing)",
      "EX Block Counter can shortcut into Basic 2 — faster string recovery",
      "Into stuns: aim for 2× full EX (block + follow-up) plus Ultimate",
      "Woodpecker needs Basics before EX/Ult to keep stacks alive",
    ],
  },
  skills: [
    {
      id: "core",
      kind: "core",
      name: "Core Passive — Guardian",
      description:
        "Gains ATK from a portion of DEF. EX Special follow-up grants all squad members a Shield scaling with DEF (30s).",
      media: `${base}/skills/tutorial-1.gif`,
    },
    {
      id: "additional",
      kind: "additional",
      name: "Additional Ability — Contractual Agreement",
      description:
        "With a same Attribute or Faction ally: while Core Passive Shield is active, protected characters gain +16% CRIT Rate.",
      media: `${base}/skills/tutorial-2.gif`,
    },
    {
      id: "na",
      kind: "normal",
      name: "Basic Attack — Debt Reconciliation",
      description:
        "Up to 3 Physical strikes. Slow hit 3 — swap-cancel or use for Energy fuel before EX windows.",
      media: `${base}/short-demo.gif`,
    },
    {
      id: "ex",
      kind: "ex",
      name: "EX Special — Cashflow Counter",
      description:
        "Blocking Stance for Fire DMG. Block Counters hit harder; press again for a follow-up that triggers Core Shield. Hold to stay blocking (decaying personal Shield up to 16% Max HP).",
      media: `${base}/skills/tutorial-1.gif`,
    },
    {
      id: "sp",
      kind: "special",
      name: "Special Attack — Fiscal Fist",
      description:
        "Block then strike for Physical DMG. Successful blocks upgrade into Block Counter. Hold for Blocking Stance with decaying Shield.",
      media: `${base}/skills/tutorial-2.gif`,
    },
    {
      id: "chain",
      kind: "chain",
      name: "Chain Attack — Signed and Sealed",
      description:
        "Wide Fire slash for massive DMG. Strong knockback — often better mid-chain than last.",
      media: `${base}/short-demo.gif`,
    },
    {
      id: "ult",
      kind: "ultimate",
      name: "Ultimate — Complete Payback",
      description:
        "At max Decibel: large Fire strike, recovers 3 Assist Points. Primary stun-window damage tool.",
      media: `${base}/short-demo.gif`,
    },
    {
      id: "dodge",
      kind: "dodge",
      name: "Dodge Counter — Accounts Settled",
      description:
        "After Perfect Dodge, Fire strike. Preferred Energy tool vs regular Special Block Counter.",
      media: `${base}/skills/tutorial-2.gif`,
    },
    {
      id: "assist",
      kind: "assist",
      name: "Assist — Risk Allocation / Don't Break Contract",
      description:
        "Defensive Assist parries for massive Daze (1 Assist Point as a Defender). Follow-Up charges a Fire strike.",
      media: `${base}/skills/tutorial-1.gif`,
    },
  ],
  mindscapes: [
    {
      level: 1,
      title: "Reacting Force",
      effect:
        "Successful Special / EX Block: blocked enemy deals −30% DMG for 15s.",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 2,
      title: "Offense Through Defense",
      effect:
        "Block Counter on Special / EX deals extra DMG equal to 300% of Ben's DEF.",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 3,
      title: "Careful Accounting",
      effect: "Basic / Assist / Dodge / Special / Chain Lv. +2",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 4,
      title: "Agile Adaptation",
      effect:
        "Blocking during Special / EX invulnerability makes the following counter deal +30% DMG.",
      background: `${base}/mindscape/full.png`,
    },
    {
      level: 5,
      title: "Meticulous Detail",
      effect: "Basic / Assist / Dodge / Special / Chain Lv. +2",
      background: `${base}/mindscape/full.png`,
    },
    {
      level: 6,
      title: "Wild Spirit",
      effect:
        "After EX attack / follow-up: Basic, Dash, and Dodge Counter Daze +20% for 12s.",
      background: `${base}/mindscape/full.png`,
    },
  ],
  build: {
    wEngines: [
      {
        tier: "best",
        name: "Tremor Trigram Vessel",
        rarity: 5,
        image: "/items/w-engines/tremor-trigram-vessel.png",
        dmgScore: "101.86%",
        note: "Prydwen top pick for EX / Ultimate-heavy Ben (Pan signature). Energy-on-HP-loss caveat — EX block shield may not trigger the Energy refund.",
      },
      {
        tier: "recommended",
        name: "Hailstorm Shrine",
        rarity: 5,
        image: "/items/w-engines/hailstorm-shrine.png",
        dmgScore: "100.51%",
        note: "Balanced Void Hunter stick — high Base ATK + CRIT Rate, easy to build around.",
      },
      {
        tier: "recommended",
        name: "Cloudcleave Radiance",
        rarity: 5,
        image: "/items/w-engines/cloudcleave-radiance.png",
        dmgScore: "100.71%",
        note: "CRIT DMG Void Hunter stick — needs CRIT Rate subs to shine.",
      },
      {
        tier: "recommended",
        name: "Heartstring Nocturne",
        rarity: 5,
        image: "/items/w-engines/heartstring-nocturne.png",
        dmgScore: "100.16%",
        note: "CRIT Rate limited stick — slightly behind Hailstorm on Base ATK but still solid.",
      },
      {
        tier: "signature",
        name: "Big Cylinder",
        rarity: 4,
        note: "His signature W-Engine — workable F2P Defense option when you lack limited Attack sticks.",
      },
    ],
    driveDiscs: [
      {
        rank: 1,
        pieces: 4,
        name: "Woodpecker Electro",
        image: "/items/drive-discs/woodpecker-electro.png",
        note: "Best generalist. Manage Basics before EX/Ult to keep combat ATK stacks. Pair Inferno / Astral / Hormone 2pc.",
      },
      {
        rank: 2,
        pieces: 4,
        name: "Inferno Metal",
        image: "/items/drive-discs/inferno-metal.png",
        note: "Huge CRIT Rate when Burn is up — niche unless Yuzuha / Burnice keep Anomaly rolling.",
      },
      {
        rank: 3,
        pieces: 4,
        name: "Puffer Electro",
        image: "/items/drive-discs/puffer-electro.png",
        note: "Dialyn teams only — early Chain + Ult conversion keeps Ultimate DMG buff relevant.",
      },
      {
        pieces: 2,
        name: "Woodpecker Electro",
        image: "/items/drive-discs/woodpecker-electro.png",
        note: "Recommended 2pc flex for CRIT Rate.",
      },
      {
        pieces: 2,
        name: "Astral Voice",
        image: "/items/drive-discs/astral-voice.png",
        note: "Recommended 2pc flex for team DMG via Quick Assist.",
      },
      {
        pieces: 2,
        name: "Inferno Metal",
        image: "/items/drive-discs/inferno-metal.png",
        note: "Recommended 2pc flex for Fire CRIT Rate.",
      },
    ],
    mainStats: [
      "Disk 4: CRIT Rate% ≥ CRIT DMG%",
      "Disk 5: Fire DMG% = PEN Ratio%",
      "Disk 6: ATK%",
    ],
    substats: ["CRIT Rate (70%+ aim) = CRIT DMG", "ATK%", "PEN = ATK"],
    priority: "CRIT > ATK% > DEF comfort for Shield / Core convert",
    skillPriority: [
      "Chain Attack",
      "Special Attack",
      "Assist",
      "Basic Attack",
      "Dodge",
    ],
    endgameStats: [
      "ATK 2700–3600+",
      "DEF 1400–2600+",
      "CRIT Rate 50–60%+",
      "CRIT DMG 100–120%+",
      "HP 11500+",
    ],
  },
  teams: [
    {
      id: "syn-orphie",
      name: "Premium — Orphie core",
      members: [
        { slug: "ben", name: "Ben", icon: `${base}/icon.png` },
        { name: "Orphie & Magus", icon: "/agents/shared/orphie-icon.png" },
        { name: "Dialyn", icon: "/agents/shared/dialyn-icon.png" },
      ],
      why: "Prydwen: Orphie is Ben's best partner — Zeroed In, Aftershocks, and Attacker class enabling Dialyn. Highest-performing Ben cores are really Orphie teams.",
    },
    {
      id: "syn-koleda",
      name: "Belobog — Koleda / Lucy",
      members: [
        { slug: "ben", name: "Ben", icon: `${base}/icon.png` },
        { name: "Koleda", icon: "/agents/shared/koleda-icon.png" },
        { name: "Lucy", icon: "/agents/luciana-de-montefio/icon.png" },
      ],
      why: "Faction Additional Ability + Koleda Ult / Enhanced Basic upgrades when Ben is present. Strong non-limited Belobog starter core.",
    },
    {
      id: "syn-stun",
      name: "Stun flex — Lighter / Trigger",
      members: [
        { slug: "ben", name: "Ben", icon: `${base}/icon.png` },
        { name: "Lighter", icon: "/agents/lighter/icon.png" },
        { name: "Trigger", icon: "/agents/shared/trigger-icon.png" },
      ],
      why: "Lighter for buff value and stun extension; Trigger / Ju Fufu as runner-up stun options when Orphie isn't available.",
    },
  ],
  lore: [
    {
      id: "l1",
      order: 1,
      title: "Head of Finance",
      summary: "1 year, 321 days.",
      body: "After 1 year and 321 days at Belobog, Koleda promoted Ben to Head of Finance. He's followed her faithfully ever since — Inter-Knot handle: The Random Processor.",
    },
    {
      id: "l2",
      order: 2,
      title: "Calculator paws",
      summary: "Bones vs. books.",
      body: "Official line: those paws could shatter bones — luckily they're busy tapping a calculator. He balances battlefield pillar swings with office ledgers, dreaming of a jar of caviar.",
    },
    {
      id: "l3",
      order: 3,
      title: "58 ledgers",
      summary: "Fuzzy fur, no fuzzy math.",
      body: "Naturally sensitive to numbers, he has memorized all 58 account ledgers in his office. Intel once caught him in a tiny chair with tiny glasses, mashing a calculator with huge fingers.",
    },
    {
      id: "l4",
      order: 4,
      title: "From the front line",
      summary: "Operator → manager.",
      body: "Originally a frontline mechanical operator, his talents caught Koleda's eye. She pulled him into management. Grateful for that trust, he remains profoundly loyal.",
    },
    {
      id: "l5",
      order: 5,
      title: "Caviar, not fish",
      summary: "Taste and image.",
      body: "Favorite food: black caviar. Dislikes fish. Outfit serves Belobog's image more than personal taste — Anton even took his glasses to keep him looking intimidating, so he only wears tiny ones for accounting.",
    },
    {
      id: "l6",
      order: 6,
      title: "Now",
      summary: "Soft menace.",
      body: "Belle expected a monster and found a soft, furry, gentle bear. Wise notes the menacing image still works on enemies. Birthday: December 23rd. Height: 192 cm. Tagline: math nerd who still beats on thugs.",
    },
  ],
  relationships: [
    {
      name: "Koleda Belobog",
      label: "President / loyalty",
      icon: "/agents/shared/koleda-icon.png",
      note: "Promoted him to Head of Finance. He repays that recognition with absolute loyalty — and kit synergy that upgrades her Ult.",
    },
    {
      agentSlug: "anton",
      name: "Anton Ivanov",
      label: "Belobog coworker",
      icon: "/agents/shared/anton-icon.png",
      note: "Works site energy vs. ledger energy. Anton confiscated Ben's glasses to protect the intimidation brand.",
    },
    {
      name: "Grace Howard",
      label: "Belobog coworker",
      icon: "/agents/shared/grace-icon.png",
      note: "Fellow Belobog specialist — machines and money under the same roof.",
    },
    {
      name: "Bro (Jackhammer)",
      label: "Anton's friend",
      note: "Not Ben's — but the construction site soundtrack he has to budget around.",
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
      id: "g-bday-2024",
      label: "Birthday 2024",
      kind: "promo",
      src: `${base}/birthday-2024.png`,
    },
    {
      id: "g-bday-2025",
      label: "Birthday 2025",
      kind: "promo",
      src: `${base}/birthday-2025.png`,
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
