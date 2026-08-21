import type { Agent } from "@/types/agent";

const base = "/agents/ellen";

/**
 * Competitive notes primarily from Prydwen (Patch 2.5).
 * Lore from ZZZ Wiki + official intros. Arts from Wiki Media.
 * Note: wiki has no Agent Short Demo — transition uses Exclusive Skin GIF.
 */
export const ellen: Agent = {
  slug: "ellen",
  codename: "Ellen",
  fullName: "Ellen Joe",
  number: "16",
  faction: "Victoria Housekeeping Co.",
  rank: "S",
  attribute: "Ice",
  specialty: "Attack",
  tagline: "Ah, another annoying commission... I should've taken a different shift.",
  summary:
    "S-Rank Ice Attack Shark Thiren — Victoria maid by shift, sleepy student by day. Flash Freeze charges, Roaming scissors, and Core CRIT DMG on key Ice skills. Revamped in 2.0; still a top Ice carry with Dialyn / Lighter / Astra or classic Lycaon + Soukaku.",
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
      "https://zenless-zone-zero.fandom.com/wiki/Ellen_Joe/Media",
  },
  sources: {
    prydwen: "https://www.prydwen.gg/zenless/characters/ellen",
    wiki: "https://zenless-zone-zero.fandom.com/wiki/Ellen_Joe",
    wikiLore: "https://zenless-zone-zero.fandom.com/wiki/Ellen_Joe/Lore",
    wikiMedia: "https://zenless-zone-zero.fandom.com/wiki/Ellen_Joe/Media",
  },
  review: {
    tier: "T1.5",
    roleLabel: "Crit DPS",
    updated: "Prydwen · Patch 2.5 · 19 Aug 2026",
    summary:
      "On-field Ice Attack with Roaming mobility, Flash Freeze resource loops, and huge Core CRIT DMG on scissors / Flash Freeze skills. Kit revamp restored launch-era dominance; versatile AoE and boss damage with a longer Chain that can eat stun time.",
    pros: [
      "High Ice damage that's easy to access once Flash Freeze rhythm clicks",
      "Cohesive kit — speed, self-buffs, invuln, and charge-parry tools",
      "Wide AoE, grouping, and bonus hits on medium/large foes — handles most matchups",
    ],
    cons: [
      "On-fielder with many combos — harder to pilot than simpler DPS kits",
      "Lengthy Chain Attack can crowd a single stun window",
    ],
  },
  playstyle: {
    overview:
      "Roam → Charged Arctic Ambush for Flash Freeze → Flash Freeze Trimming / Glacial Blade Wave / Icy Blade loops. Bank Energy for Tail Swipe → Sharknami into stun. Perfect Dodge / Quick Assist for Quick Charge.",
    comboWithEnergy: [
      "EX Special: Tail Swipe → Sharknami",
      "Icy Blade auto-follow (when triggered)",
      "Flash Freeze Basics / Glacial Blade Wave in stun",
      "Ultimate: Endless Winter + Chain when Decibels allow",
    ],
    comboWithoutEnergy: [
      "Hold / double-tap Dodge → Roaming",
      "Charged Arctic Ambush (3 Flash Freeze) or Swift Scissors (1)",
      "Flash Freeze Trimming → Icy Blade / Glacial Blade Wave",
      "Perfect Dodge → Quick Charge for next Ambush",
    ],
    tips: [
      "Core Sharp-Toothed: huge CRIT DMG on Charged Ambush, Flash Freeze Basics, Icy Blade, Glacial Blade Wave, Chain, Ult",
      "Rising Storm: stack Ice DMG% by dealing Ice — easy 30% uptime with Stun / Ice / Victoria ally",
      "Into stun: aim ~80–100 Energy for Tail Swipe → Sharknami plus another Tail Swipe → B3",
      "Dash-cancel Ult / Chain endlag; refresh Deep Sea Visitor with Basics",
      "Freeze extends stun — don't overshoot Anomaly if the boss freezes",
    ],
  },
  skills: [
    {
      id: "core",
      kind: "core",
      name: "Core Passive — Sharp-Toothed",
      description:
        "Charged Arctic Ambush and Flash Freeze Trimming gain large CRIT DMG. Also applies to Chain, Ultimate, Icy Blade, and Glacial Blade Wave.",
      media: `${base}/skills/tutorial-1.gif`,
    },
    {
      id: "additional",
      kind: "additional",
      name: "Additional Ability — Rising Storm",
      description:
        "With a Stun ally or same Attribute / Faction: dealing Ice DMG stacks +3% subsequent Ice DMG (max 10, 10s).",
      media: `${base}/skills/tutorial-2.gif`,
    },
    {
      id: "na",
      kind: "normal",
      name: "Basic — Saw Teeth / Flash Freeze Trimming",
      description:
        "Physical 3-slash string, or Ice Flash Freeze string that spends charges. Extend hit 3; Icy Blade / Glacial Blade Wave branch from key finishers.",
      media: `${base}/skills/new-mechanics.gif`,
    },
    {
      id: "ex",
      kind: "ex",
      name: "EX Special — Tail Swipe / Sharknami",
      description:
        "Tail Swipe for Ice DMG + 1 Flash Freeze, skips to Basic 3. Press again for Sharknami — bigger slash series + another charge.",
      media: `${base}/skills/mechanics-4.gif`,
    },
    {
      id: "sp",
      kind: "special",
      name: "Special Attack — Drift",
      description: "Quick Ice tail sweep. Usually skipped in favor of EX.",
      media: `${base}/skills/tutorial-2.gif`,
    },
    {
      id: "chain",
      kind: "chain",
      name: "Chain Attack — Avalanche",
      description:
        "Crash down into an ice storm for massive Ice DMG. Strong but long — budget stun time carefully.",
      media: `${base}/skills/mechanics-4.gif`,
    },
    {
      id: "ult",
      kind: "ultimate",
      name: "Ultimate — Endless Winter",
      description:
        "At max Decibel: ice storm into a powerful scissor strike. Primary stun burst with Core CRIT DMG.",
      media: `${base}/skills/mechanics-3.gif`,
    },
    {
      id: "dodge",
      kind: "dodge",
      name: "Dodge — Vortex / Arctic Ambush",
      description:
        "Roaming state for free sprint. Arctic Ambush (Swift or Charged) builds Flash Freeze; Perfect Dodge grants Quick Charge. Reef Rock Dodge Counter cuts Ice.",
      media: `${base}/skills/tutorial-1.gif`,
    },
    {
      id: "assist",
      kind: "assist",
      name: "Assist — Wavefront / Shark Cruiser",
      description:
        "Defensive Assist for Daze; Follow-Up charge slash with extend. Quick Assist grants Quick Charge and can enter Roaming.",
      media: `${base}/skills/tutorial-2.gif`,
    },
  ],
  mindscapes: [
    {
      level: 1,
      title: "Glacial Omen",
      effect:
        "Swift Ambush → 3 Flash Freeze; Charged → 6. Each charge spent: +2% CRIT Rate for 15s (max 6 stacks).",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 2,
      title: "Arctic Ocean Predator",
      effect:
        "Flash Freeze Basic 3 can cancel into Sharknami. EX Special: +20% CRIT DMG per Flash Freeze Charge (max 60%).",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 3,
      title: "Overtime-Intolerant",
      effect: "Basic / Assist / Dodge / Special / Chain Lv. +2",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 4,
      title: "Endless Hoarfrost",
      effect:
        "Squad Freeze or Stun: Ellen gains 6 Flash Freeze + Quick Charge + 4 Energy (Energy once / 10s).",
      background: `${base}/mindscape/full.png`,
    },
    {
      level: 5,
      title: "Adequate Sleep",
      effect: "Basic / Assist / Dodge / Special / Chain Lv. +2",
      background: `${base}/mindscape/full.png`,
    },
    {
      level: 6,
      title: "The Feast Begins",
      effect:
        "EX / Chain / Quick Charge: +20% PEN Ratio for 6s + Feast stack (max 3). At 3 stacks, Charged Ambush spends them for +250% DMG on that strike.",
      background: `${base}/mindscape/full.png`,
    },
  ],
  build: {
    wEngines: [
      {
        tier: "signature",
        name: "Deep Sea Visitor",
        rarity: 5,
        image: "/items/w-engines/deep-sea-visitor.png",
        dmgScore: "100.00%",
        note: "Her signature — CRIT Rate + Ice DMG, more CRIT Rate after Basic / Ice Dash hits. Prydwen top usage.",
      },
      {
        tier: "best",
        name: "Myriad Eclipse",
        rarity: 5,
        image: "/items/w-engines/myriad-eclipse.png",
        dmgScore: "99.01%",
        note: "Often matches signature — DEF shred after EX / Chain / Ult is easy to keep in stun.",
      },
      {
        tier: "recommended",
        name: "Heartstring Nocturne",
        rarity: 5,
        image: "/items/w-engines/heartstring-nocturne.png",
        dmgScore: "91.68%",
        note: "Best general CRIT stick — CRIT DMG can saturate on Ellen but raw stats still compete.",
      },
      {
        tier: "recommended",
        name: "Starlight Engine",
        rarity: 4,
        image: "/items/w-engines/starlight-engine.png",
        dmgScore: "77.12%",
        note: "Solid F2P — Combat ATK after Dodge Counter / Quick Assist.",
      },
    ],
    driveDiscs: [
      {
        rank: 1,
        pieces: 4,
        name: "Puffer Electro",
        image: "/items/drive-discs/puffer-electro.png",
        note: "Best with Dialyn — double Ult / every-stun Ult keeps Combat ATK + Ult DMG up.",
      },
      {
        rank: 2,
        pieces: 4,
        name: "Woodpecker Electro",
        image: "/items/drive-discs/woodpecker-electro.png",
        note: "Best generalist — Basics + EX keep stacks. Pair Polar Metal / Branch / Astral 2pc.",
      },
      {
        rank: 3,
        pieces: 4,
        name: "Shadow Harmony",
        image: "/items/drive-discs/shadow-harmony.png",
        note: "Usable via Dash Attack charge loops — usually behind Woodpecker in stun.",
      },
      {
        pieces: 2,
        name: "Polar Metal",
        image: "/items/drive-discs/polar-metal.png",
        note: "Recommended 2pc flex for Ice DMG.",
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
        note: "Recommended 2pc flex with Quick Assist supports.",
      },
    ],
    mainStats: [
      "Disk 4: CRIT DMG%",
      "Disk 5: PEN Ratio% > Ice DMG%",
      "Disk 6: ATK%",
    ],
    substats: ["CRIT DMG ≥ CRIT Rate", "ATK%", "PEN = ATK"],
    priority: "CRIT Rate toward 90–100% (Core loves it) > CRIT DMG > ATK%",
    skillPriority: [
      "Chain Attack",
      "Special Attack",
      "Basic Attack",
      "Dodge",
      "Assist",
    ],
    endgameStats: [
      "ATK 2600–3000+",
      "CRIT Rate 90–100%",
      "CRIT DMG 120–180%+",
      "HP 9500+",
      "DEF 780+",
    ],
  },
  teams: [
    {
      id: "syn-dialyn",
      name: "Premium — Dialyn / Astra",
      members: [
        { slug: "ellen", name: "Ellen", icon: `${base}/icon.png` },
        { name: "Dialyn", icon: "/agents/shared/dialyn-icon.png" },
        { name: "Astra Yao", icon: "/agents/shared/astra-icon.png" },
      ],
      why: "Prydwen: Dialyn is her best Stunner — Ult conversion, stun extension, low field time. Astra for Quick Assists, Chains, and Attack buffs.",
    },
    {
      id: "syn-lighter",
      name: "Ice — Lighter stun",
      members: [
        { slug: "ellen", name: "Ellen", icon: `${base}/icon.png` },
        { name: "Lighter", icon: "/agents/shared/lighter-icon.png" },
        { name: "Astra Yao", icon: "/agents/shared/astra-icon.png" },
      ],
      why: "Lighter tops non-Dialyn stun options — Ice DMG, Ice RES shred, Daze, stun extension. Trigger / Ju Fufu / Lycaon as competitive flexes.",
    },
    {
      id: "syn-victoria",
      name: "Victoria F2P — Lycaon / Soukaku",
      members: [
        { slug: "ellen", name: "Ellen", icon: `${base}/icon.png` },
        { name: "Lycaon", icon: "/agents/shared/lycaon-icon.png" },
        { name: "Soukaku", icon: "/agents/shared/soukaku-icon.png" },
      ],
      why: "Classic launch core — Ice AA both ways, Soukaku Ice RES / ATK / Anomaly for Freeze stun extensions. Easy strong team from standard pool.",
    },
  ],
  lore: [
    {
      id: "l1",
      order: 1,
      title: "Less is more",
      summary: "Simple shifts only.",
      body: "Complexity has no place here. Work smart, rest more, take breaks to minimize the annoyance of working — and savor the lollipop while hiding what she really thinks.",
    },
    {
      id: "l2",
      order: 2,
      title: "Part-time shark",
      summary: "School + maid.",
      body: "Shark Thiren student in New Eridu who hates anything that burns energy. Popular at school, but she'd rather karaoke and Godfinger with Ruby, Monna, and Lynn.",
    },
    {
      id: "l3",
      order: 3,
      title: "Victoria shift",
      summary: "Security & gardens.",
      body: "Newest Victoria Housekeeping maid — security management and garden maintenance. Teammates she calls friends let her go full predator; the cost is sugar, hence the permanent lollipop.",
    },
    {
      id: "l4",
      order: 4,
      title: "Always tired",
      summary: "Double life tax.",
      body: "Intel: multitasking student + maid may explain the constant sleepiness. She talks about quitting the hassle — but values her Victoria companions for real.",
    },
    {
      id: "l5",
      order: 5,
      title: "Rina's cooking",
      summary: "Unique palate.",
      body: "Only agent who can eat Rina's whimsical dishes without breaking a sweat. Proxy suggestion: try a plate and compare reactions.",
    },
    {
      id: "l6",
      order: 6,
      title: "Now",
      summary: "Scissors ready.",
      body: "Shark Rules: more karaoke coupons, skip class with an accomplice, weight and nickname stay top-secret. Birthday: January 4th. Height: 161 cm.",
    },
  ],
  relationships: [
    {
      name: "Von Lycaon",
      label: "Butler / stun partner",
      icon: "/agents/shared/lycaon-icon.png",
      note: "Victoria lead and classic Ice stun partner — RES shred and stun multiplier for her scissors.",
    },
    {
      name: "Alexandrina Sebastiane",
      label: "Miss Rina",
      icon: "/agents/shared/rina-icon.png",
      note: "Only coworker who can stomach her cooking. Soft household support behind the sleepy shark.",
    },
    {
      agentSlug: "corin",
      name: "Corin Wickes",
      label: "Victoria coworker",
      icon: "/agents/shared/corin-icon.png",
      note: "Fellow maid — endless apologies meet endless yawns under the same roof.",
    },
    {
      name: "Soukaku",
      label: "Ice support",
      icon: "/agents/shared/soukaku-icon.png",
      note: "Shared Ice Additional Ability — F2P staple who feeds her Freeze windows and ATK buffs.",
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
      id: "g-dream",
      label: "A Dream Come True",
      kind: "animation",
      src: `${base}/dream-come-true.gif`,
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
      label: "Exclusive Skin",
      kind: "animation",
      src: `${base}/short-demo.gif`,
    },
  ],
};
