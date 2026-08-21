import type { Agent } from "@/types/agent";

const base = "/agents/billy";

/**
 * Competitive notes primarily from Prydwen (Patch 2.8).
 * Lore from ZZZ Wiki + official intros. Arts from Wiki Media.
 */
export const billy: Agent = {
  slug: "billy",
  codename: "Billy",
  fullName: "Billy Kid",
  number: "10",
  faction: "Cunning Hares",
  rank: "A",
  attribute: "Physical",
  specialty: "Attack",
  tagline: "The Starlight Knights never lose, hahahah!",
  summary:
    "A-Rank Physical Attack Agent and the second free Agent you unlock. Mobile gunslinger who crouches for +50% DMG, stacks Ultimate power from Chains, and thrives on improvisation — Dodge Counters, 360 Dash Attacks, and space control. Dated vs modern limited DPS, but still the Starlight Knight of the Cunning Hares.",
  featured: false,
  latest: false,
  theme: {
    primary: "#ff6b9d",
    secondary: "#ffb020",
    background: "#14070c",
    accent: "#ffd060",
    muted: "#8b9bb0",
    particles: "graffiti",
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
      "https://zenless-zone-zero.fandom.com/wiki/Billy_Kid/Media",
  },
  sources: {
    prydwen: "https://www.prydwen.gg/zenless/characters/billy-kid",
    wiki: "https://zenless-zone-zero.fandom.com/wiki/Billy_Kid",
    wikiLore: "https://zenless-zone-zero.fandom.com/wiki/Billy_Kid/Lore",
    wikiMedia: "https://zenless-zone-zero.fandom.com/wiki/Billy_Kid/Media",
  },
  review: {
    tier: "T2",
    roleLabel: "Crit DPS",
    updated: "Prydwen · Patch 2.8 · 19 Aug 2026",
    summary:
      "Physical Attacker with a mobile, reactive kit — Crouching Shot DMG buff, Chain-stacked Ultimates, and strong space control. Free early Agent with a low floor and high ceiling, but power-crept hard by modern limited Attackers and gated by Attribute/Faction Additional Ability partners.",
    pros: [
      "Free — second Agent unlocked in the story",
      "Very mobile: damage while repositioning, catch runners, control space",
      "Low skill floor, high ceiling — open-ended optimization for dedicated players",
      "Biggest Starlight Knight fan in New Eridu",
    ],
    cons: [
      "Main DPS who hasn't aged well vs recent Agent releases",
      "Dated Additional Ability criteria — big performance gap without right partners",
      "Demands encounter knowledge; no clear beginner combo sheet",
      "...and he will make sure you know about Starlight Knights",
    ],
  },
  playstyle: {
    overview:
      "Improv gunslinger: enter Crouching for Core DMG, weave Rolling Shots / 360 Dash Attacks / Dodge Counters, bank 2 Chains before Ultimate when Additional Ability is active. Always re-Crouch before EX / Ult after swapping.",
    comboWithEnergy: [
      "Hold Basic → Rolling Shot → Crouching state",
      "EX Special: Clearance Time (while Crouching)",
      "2× Chain Attack → Ultimate: Starlight Sparkle (Additional stacks)",
      "Pseudo-Crouch after Ult: Standing Shot → 360 Dash loops",
    ],
    comboWithoutEnergy: [
      "Hold Basic into Crouching Fire",
      "Move → Dodge → Hold Basic (360 Dash reposition while Crouching)",
      "Dodge Counter: Fair Fight on yellow flashes",
      "Special: Stand Still for pierce / animation cancel",
    ],
    tips: [
      "Core +50% DMG is a state — EX / Ult inherit it if you Crouch first",
      "Ranged fall-off exists — don't sit too far even with Signature range buff",
      "M2: Rolling Shot counts as dodge → auto Dodge Counter on Perfect Dodge",
      "Aim reset: any attack (Roll / Dash / Special) re-aims Crouching Fire",
      "After Ult while Crouching: game keeps Crouch buff on Standing Shot loops",
    ],
  },
  skills: [
    {
      id: "core",
      kind: "core",
      name: "Core Passive — Steady Shot",
      description:
        "Entering Crouching Shot during Basic Attack grants a large DMG bonus until he moves, returns to standby, or is knocked back / launched.",
      media: `${base}/skills/tutorial-1.gif`,
    },
    {
      id: "additional",
      kind: "additional",
      name: "Additional Ability — Team Starlight",
      description:
        "With same Attribute or Faction ally: each Chain Attack buffs his next Ultimate by 50% (stacks 2). Resets when Ultimate fires.",
      media: `${base}/skills/tutorial-2.gif`,
    },
    {
      id: "na",
      kind: "normal",
      name: "Basic Attack — Full Firepower",
      description:
        "Piercing Physical fire. Hold / mash into Crouching Shot; joystick Rolling Shot to reposition; release for Finishing Shot.",
      media: `${base}/short-demo.gif`,
    },
    {
      id: "ex",
      kind: "ex",
      name: "EX Special — Clearance Time",
      description:
        "Powerful straight-line pierce for massive Physical DMG. M4 adds CRIT Rate the closer he is (up to +32%).",
      media: `${base}/skills/tutorial-1.gif`,
    },
    {
      id: "sp",
      kind: "special",
      name: "Special Attack — Stand Still",
      description:
        "Up to 3 piercing line shots. Heavy Attack tags for Chains; useful for cancels more than raw damage.",
      media: `${base}/skills/tutorial-2.gif`,
    },
    {
      id: "chain",
      kind: "chain",
      name: "Chain Attack — Starlight Mirage",
      description:
        "Wide-area pierce for massive Physical DMG. Primary tool to stack Additional Ability before Ultimate.",
      media: `${base}/short-demo.gif`,
    },
    {
      id: "ult",
      kind: "ultimate",
      name: "Ultimate — Starlight Sparkle",
      description:
        "At max Decibel: huge area pierce. Best after 2 Chain stacks when Additional Ability is online.",
      media: `${base}/short-demo.gif`,
    },
    {
      id: "dodge",
      kind: "dodge",
      name: "Dodge — Risky Business / Fair Fight",
      description:
        "Two Dash Attacks (line vs 360). Dodge Counter pierces a line — primary damage tool, especially with M2.",
      media: `${base}/skills/tutorial-2.gif`,
    },
    {
      id: "assist",
      kind: "assist",
      name: "Assist — Flash Spin / Fatal Shot",
      description:
        "Evasive Assist into Vital View; Follow-Up pierces a wide front. Strong when he gets off-field windows.",
      media: `${base}/skills/tutorial-1.gif`,
    },
  ],
  mindscapes: [
    {
      level: 1,
      title: "Dazzling Entrance",
      effect:
        "Dash Attack or Dodge Counter hit: +2.7 Energy (once every 5s).",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 2,
      title: "Roaming Gunslinger",
      effect:
        "Dodge Counter DMG +25%. Rolling Shots count as dodges (invuln + Perfect Dodge). Perfect Dodge Rolling Shot auto-converts to Dodge Counter.",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 3,
      title: "Teachings of the Starlight Knights",
      effect: "Basic / Assist / Dodge / Special / Chain Lv. +2",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 4,
      title: "Starlight Ballistics",
      effect:
        "EX Special CRIT Rate scales with proximity — closer is better, up to +32%.",
      background: `${base}/mindscape/full.png`,
    },
    {
      level: 5,
      title: "Lost Technological Constructs",
      effect: "Basic / Assist / Dodge / Special / Chain Lv. +2",
      background: `${base}/mindscape/full.png`,
    },
    {
      level: 6,
      title: "Starlight Hero",
      effect:
        "Every 10 hits or Perfect Dodge: +6% DMG (max 5 stacks). Resets if knocked back or launched.",
      background: `${base}/mindscape/full.png`,
    },
  ],
  build: {
    wEngines: [
      {
        tier: "best",
        name: "The Brimstone",
        rarity: 5,
        image: "/items/w-engines/the-brimstone.png",
        dmgScore: "116.43%",
        note: "Prydwen S5 top — Basic / Dash / Dodge Counter loops stack it constantly. Low Base ATK and no CRIT Rate, but uptime carries.",
      },
      {
        tier: "recommended",
        name: "Cloudcleave Radiance",
        rarity: 5,
        image: "/items/w-engines/cloudcleave-radiance.png",
        dmgScore: "108.16%",
        note: "Strong Physical RES Ignore + CRIT DMG stick even without Ether Veil uptime.",
      },
      {
        tier: "recommended",
        name: "Heartstring Nocturne",
        rarity: 5,
        image: "/items/w-engines/heartstring-nocturne.png",
        dmgScore: "103.20%",
        note: "Unconditional CRIT Rate / CRIT DMG — easy premium stick.",
      },
      {
        tier: "recommended",
        name: "Steel Cushion",
        rarity: 5,
        image: "/items/w-engines/steel-cushion.png",
        dmgScore: "100.22%",
        note: "Nekomata signature — Physical DMG + backstab. Mobility helps uptime (~80% assumed in calcs).",
      },
      {
        tier: "signature",
        name: "Starlight Engine Replica",
        rarity: 4,
        image: "/items/w-engines/starlight-engine-replica.png",
        dmgScore: "100.00%",
        note: "His signature — huge Physical DMG% for ranged play. Best A-Rank option.",
      },
      {
        tier: "recommended",
        name: "Starlight Engine",
        rarity: 4,
        image: "/items/w-engines/starlight-engine.png",
        dmgScore: "91.14%",
        note: "Best craftable F2P — Combat ATK from Dodge Counters. Needs Quick Assists through long stuns.",
      },
    ],
    driveDiscs: [
      {
        rank: 1,
        pieces: 4,
        name: "Woodpecker Electro",
        image: "/items/drive-discs/woodpecker-electro.png",
        note: "Best when managed — Crouch Basics + Dodge Counters keep Combat ATK stacks. Pair Branch / Hormone / Astral / Puffer 2pc.",
      },
      {
        rank: 2,
        pieces: 4,
        name: "Shadow Harmony",
        image: "/items/drive-discs/shadow-harmony.png",
        note: "Most consistent — 360 Dash loops sustain stacks with free CRIT Rate. Easy set-and-forget.",
      },
      {
        rank: 3,
        pieces: 4,
        name: "Puffer Electro",
        image: "/items/drive-discs/puffer-electro.png",
        note: "Dialyn teams — Ult every stun makes Combat ATK from Ult more relevant despite DMG% saturation.",
      },
      {
        pieces: 2,
        name: "Woodpecker Electro",
        image: "/items/drive-discs/woodpecker-electro.png",
        note: "Recommended 2pc flex for CRIT Rate.",
      },
      {
        pieces: 2,
        name: "Branch & Blade Song",
        note: "Recommended 2pc flex for CRIT DMG.",
      },
      {
        pieces: 2,
        name: "Hormone Punk",
        image: "/items/drive-discs/hormone-punk.png",
        note: "Recommended 2pc flex for ATK% on field entry.",
      },
    ],
    mainStats: [
      "Disk 4: CRIT Rate% = CRIT DMG%",
      "Disk 5: PEN Ratio ≥ ATK% > Physical DMG%",
      "Disk 6: ATK%",
    ],
    substats: ["CRIT Rate = CRIT DMG", "ATK%", "PEN = ATK"],
    priority: "CRIT > ATK% > PEN",
    skillPriority: [
      "Chain Attack",
      "Special Attack",
      "Dodge",
      "Basic Attack",
      "Assist",
    ],
    endgameStats: [
      "ATK 2400–2800+",
      "CRIT Rate 70–80%",
      "CRIT DMG 140–160%+",
      "HP 9000+",
      "DEF 800+",
    ],
  },
  teams: [
    {
      id: "syn-dialyn",
      name: "Premium — Dialyn stun",
      members: [
        { slug: "billy", name: "Billy", icon: `${base}/icon.png` },
        { name: "Dialyn", icon: "/agents/shared/dialyn-icon.png" },
        { name: "Astra Yao", icon: "/agents/shared/astra-icon.png" },
      ],
      why: "Prydwen: Dialyn is Billy's best Stunner — Physical AA, Ult conversion, flexible field time. With Astra, absurd buffs plus Chain / Ult sustain for Additional stacks.",
    },
    {
      id: "syn-hares",
      name: "Cunning Hares — Nicole",
      members: [
        { slug: "billy", name: "Billy", icon: `${base}/icon.png` },
        { slug: "anby", name: "Anby", icon: "/agents/shared/anby-icon.png" },
        { name: "Nicole", icon: "/agents/shared/nicole-icon.png" },
      ],
      why: "Faction Additional Ability both ways. Nicole DEF shred opens stun burst windows; classic early-game and still solid F2P core.",
    },
    {
      id: "syn-caesar",
      name: "Physical — Caesar",
      members: [
        { slug: "billy", name: "Billy", icon: `${base}/icon.png` },
        { name: "Caesar", icon: "/agents/shared/caesar-icon.png" },
        { name: "Nicole", icon: "/agents/shared/nicole-icon.png" },
      ],
      why: "Caesar shares Physical for AA, adds Daze with low field time, ATK buffs and DMG% shred — Outer Ring Big Sis energy.",
    },
  ],
  lore: [
    {
      id: "l1",
      order: 1,
      title: "White Chariot",
      summary: "Cunning Hares gun.",
      body: "Handsome Intelligent Construct with a carefree personality. Calls himself a Starlight Knight, quotes the show constantly, and names his custom revolvers \"the girls\" — a gift from an old friend.",
    },
    {
      id: "l2",
      order: 2,
      title: "Calydon Reaper",
      summary: "Outer Ring past.",
      body: "Found in Lost Tech Ruins, sold to Calydon's leader, named Billy Kid, and made champion — the \"Red Scarf.\" Thugs feared the Calydon Reaper. Close with Big Daddy and Caesar (\"Big Sis\").",
    },
    {
      id: "l3",
      order: 3,
      title: "Leaving Calydon",
      summary: "Arm for Big Sis.",
      body: "When the gang split, Billy stayed with Big Daddy and Caesar — his spare arm became her prosthetic. Bonded with Lighter, his successor, then left for New Eridu with two guns from a friend.",
    },
    {
      id: "l4",
      order: 4,
      title: "Gentle House",
      summary: "Weird twist of fate.",
      body: "Ended up with the Cunning Hares and became a close ally to Phaethon. Passed the forbidden fruit test — self-aware machine who insists he's obviously very smart.",
    },
    {
      id: "l5",
      order: 5,
      title: "Starlight Knight",
      summary: "FX and justice.",
      body: "Obsessed with Starlight Knight and idol Monica. With Nicole's money he bought mods to look the part. Trust impressions ask: does he love justice — or the special effects?",
    },
    {
      id: "l6",
      order: 6,
      title: "Now",
      summary: "Never lose.",
      body: "Former Outer Ring Champion who can outmatch Lighter in a fistfight — once he gets serious. Birthday: November 25th. Height: 188 cm. Tagline: The Starlight Knights never lose!",
    },
  ],
  relationships: [
    {
      agentSlug: "anby",
      name: "Anby Demara",
      label: "Cunning Hares",
      icon: "/agents/shared/anby-icon.png",
      note: "Teammate and stage manager — she once selected his \"Top 10 Forbidden Sentences.\" Gaps in both their histories rhyme.",
    },
    {
      name: "Nicole Demara",
      label: "Boss / Hares",
      icon: "/agents/shared/nicole-icon.png",
      note: "Faction partner who funded his Starlight Knight mods. DEF shred meets Starlight Mirage.",
    },
    {
      name: "Caesar King",
      label: "Big Sis",
      icon: "/agents/shared/caesar-icon.png",
      note: "Calydon family — he gave her a prosthetic arm. Still connected to a certain Outer Ring gang leader.",
    },
    {
      name: "Lighter",
      label: "Successor",
      icon: "/agents/shared/lighter-icon.png",
      note: "Formed a close bond before Billy left Calydon. Billy was Champion before Lighter took the title.",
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
