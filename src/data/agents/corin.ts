import type { Agent } from "@/types/agent";

const base = "/agents/corin";

/**
 * Competitive notes primarily from Prydwen (review 2.3 / build 2.4 / teams 2.5).
 * Lore from ZZZ Wiki + official intros. Arts from Wiki Media.
 */
export const corin: Agent = {
  slug: "corin",
  codename: "Corin",
  fullName: "Corin Wickes",
  number: "14",
  faction: "Victoria Housekeeping Co.",
  rank: "A",
  attribute: "Physical",
  specialty: "Attack",
  tagline: "Can someone like me really manage?",
  summary:
    "A-Rank Physical Attack maid with a chainsaw twice her size. Extended Hyperfocus slashes, stun-window Ultimates, and quickswap Assist / EX / Chain loops. High ceiling for an A-Rank — and a huge gap between premium partners and accessible ones.",
  featured: false,
  latest: false,
  theme: {
    primary: "#ff6b9d",
    secondary: "#e8b4c8",
    background: "#12080e",
    accent: "#ffb0c8",
    muted: "#8b9bb0",
    particles: "void",
    motion: "smooth",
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
      "https://zenless-zone-zero.fandom.com/wiki/Corin_Wickes/Media",
  },
  sources: {
    prydwen: "https://www.prydwen.gg/zenless/characters/corin",
    wiki: "https://zenless-zone-zero.fandom.com/wiki/Corin_Wickes",
    wikiLore: "https://zenless-zone-zero.fandom.com/wiki/Corin_Wickes/Lore",
    wikiMedia: "https://zenless-zone-zero.fandom.com/wiki/Corin_Wickes/Media",
  },
  review: {
    tier: "T2",
    roleLabel: "Crit DPS",
    updated: "Prydwen · build 2.4 / teams 2.5 · 19 Aug 2026",
    summary:
      "Physical Attack quickswap carry. Damage lives in extended Hyperfocus slashes and Ultimates every stun. Surprising A-Rank ceiling with Astra / Dialyn / Trigger — but performance collapses without the right partners and Assist-heavy matchups.",
    pros: [
      "Surprisingly high damage with a real skill ceiling under the right conditions",
      "Accessible W-Engines — permanent banner options carry her far",
      "Free / standard-pool A-Rank Attack option",
    ],
    cons: [
      "Heavily skill- and team-dependent — Decibel / Assist Follow-Up / Ult every stun is complex",
      "Huge gap from best teammates to accessible or second-best options",
      "Matchup variance: shines on Physical-weak + Assist-heavy foes, drops hard elsewhere",
    ],
  },
  playstyle: {
    overview:
      "Skip slow Basic 1–2. Enter strings via Assist Follow-Up / Dodge Counter / Quick Assist / Chain. Always extend Hyperfocus slashes. Bank Decibels for Ultimate every stun; Dash-cancel Ult endlag into EX.",
    comboWithEnergy: [
      "Quick Assist / Assist Follow-Up → Basic 4+",
      "Extend chainsaw (Hyperfocus)",
      "EX Special: Beware the Skirt (stun window — extend if Energy allows)",
      "Ultimate: Very, Very Sorry! → Dash cancel → more EX / Basic 5",
    ],
    comboWithoutEnergy: [
      "Dodge Counter: Nope! or Quick Assist into mid-string",
      "Hold / mash to extend Wipeout hits 3 & 5",
      "Chain Attack: Sorry... into Basic 5",
      "Swap-cancel Basic 5 — damage still lands off-field",
    ],
    tips: [
      "Core Hyperfocus: always extend — big DMG multiplier on extended slash",
      "Additional Ability (+35% vs Stunned) often unused in premium teams without Physical / Victoria partners",
      "Perfect Assists are her Decibel engine in Astra / Trigger cores",
      "Don't fully extend EX out of stun — swap early to save Energy",
      "Trigger Chain parks her behind the enemy for Steel Cushion back attacks",
    ],
  },
  skills: [
    {
      id: "core",
      kind: "core",
      name: "Core Passive — Hyperfocus",
      description:
        "Hold or mash to extend chainsaw slash — that skill's DMG increases significantly while extended.",
      media: `${base}/skills/tutorial-1.gif`,
    },
    {
      id: "additional",
      kind: "additional",
      name: "Additional Ability — Cleanup Assistance",
      description:
        "With same Attribute or Faction ally: deals more DMG to Stunned enemies.",
      media: `${base}/skills/tutorial-2.gif`,
    },
    {
      id: "na",
      kind: "normal",
      name: "Basic Attack — Wipeout",
      description:
        "Up to 5 Physical slashes. Extend on hits 3 and 5. Prefer entering mid-string via Assists / Counters.",
      media: `${base}/short-demo.gif`,
    },
    {
      id: "ex",
      kind: "ex",
      name: "EX Special — Beware the Skirt",
      description:
        "Powerful slash series then chainsaw detonation. Extend burns Energy on connect — best fully committed in stun.",
      media: `${base}/skills/tutorial-1.gif`,
    },
    {
      id: "sp",
      kind: "special",
      name: "Special Attack — Clean Sweep",
      description:
        "Slash series into detonation. Extend available; +Anti-Interrupt and −40% DMG taken while slashing.",
      media: `${base}/skills/tutorial-2.gif`,
    },
    {
      id: "chain",
      kind: "chain",
      name: "Chain Attack — Sorry...",
      description:
        "Powerful small-area slash; extend for Hyperfocus. Skips into Basic 5 afterward.",
      media: `${base}/short-demo.gif`,
    },
    {
      id: "ult",
      kind: "ultimate",
      name: "Ultimate — Very, Very Sorry!",
      description:
        "At max Decibel: massive slash with extend. Primary stun damage — Dash-cancel the endlag.",
      media: `${base}/short-demo.gif`,
    },
    {
      id: "dodge",
      kind: "dodge",
      name: "Dodge Counter — Nope!",
      description:
        "Slash then detonate; extend available. Strong string entry into mid Basics.",
      media: `${base}/skills/tutorial-2.gif`,
    },
    {
      id: "assist",
      kind: "assist",
      name: "Assist — P—Please allow me! / Quick Sweep",
      description:
        "Defensive Assist for Decibels; Follow-Up slash series into detonation with extend — key combo starter.",
      media: `${base}/skills/tutorial-1.gif`,
    },
  ],
  mindscapes: [
    {
      level: 1,
      title: "Open Trauma",
      effect:
        "Chain or Ultimate hit: +12% DMG against that target for 15s.",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 2,
      title: "Atomic Smash",
      effect:
        "EX / Chain / Ultimate hit: −0.5% Physical RES per stack (max 20, 5s each).",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 3,
      title: "Amateur Maid",
      effect: "Basic / Assist / Dodge / Special / Chain Lv. +2",
      background: `${base}/mindscape/partial.png`,
    },
    {
      level: 4,
      title: "Battlefield Retainer",
      effect:
        "Quick Assist, Defensive Assist, or Chain: recover 7.2 Energy (once every 16s).",
      background: `${base}/mindscape/full.png`,
    },
    {
      level: 5,
      title: "Special Ops Maid",
      effect: "Basic / Assist / Dodge / Special / Chain Lv. +2",
      background: `${base}/mindscape/full.png`,
    },
    {
      level: 6,
      title: "Accumulated Release",
      effect:
        "Extended slash builds Charge (max 40). Detonation on Dodge Counter / Special / EX / Quick Assist / Assist Follow-Up consumes stacks for +3% ATK DMG each.",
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
        dmgScore: "100.28%",
        note: "Prydwen: best CRIT stick for Attack Agents — huge unconditional CRIT Rate / CRIT DMG.",
      },
      {
        tier: "recommended",
        name: "Steel Cushion",
        rarity: 5,
        image: "/items/w-engines/steel-cushion.png",
        dmgScore: "100.00%",
        note: "Most-used permanent option — CRIT Rate + Physical DMG. Trigger Chain enables back attacks for free.",
      },
      {
        tier: "recommended",
        name: "Cloudcleave Radiance",
        rarity: 5,
        image: "/items/w-engines/cloudcleave-radiance.png",
        note: "Strong Physical RES Ignore / CRIT DMG stick when available.",
      },
      {
        tier: "signature",
        name: "Housekeeper",
        rarity: 4,
        image: "/items/w-engines/housekeeper.png",
        dmgScore: "87.16%",
        note: "Her signature — Physical DMG on EX is short-lived but fine when no S-Rank stick exists.",
      },
      {
        tier: "recommended",
        name: "Starlight Engine",
        rarity: 4,
        image: "/items/w-engines/starlight-engine.png",
        dmgScore: "84.51%",
        note: "Solid craftable F2P — Combat ATK after Dodge Counter / Quick Assist.",
      },
    ],
    driveDiscs: [
      {
        rank: 1,
        pieces: 4,
        name: "Puffer Electro",
        image: "/items/drive-discs/puffer-electro.png",
        note: "Best with Dialyn — Ult conversion keeps Ult DMG / Combat ATK buffs up through stun.",
      },
      {
        rank: 2,
        pieces: 4,
        name: "Hormone Punk",
        image: "/items/drive-discs/hormone-punk.png",
        note: "Highest stun-window potential if you time field entries — volatile but strong for her burst kit.",
      },
      {
        rank: 3,
        pieces: 4,
        name: "Woodpecker Electro",
        image: "/items/drive-discs/woodpecker-electro.png",
        note: "Generalist Combat ATK — works when Dialyn / Hormone timing isn't available.",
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
        note: "Recommended 2pc flex with Quick Assist teams.",
      },
      {
        pieces: 2,
        name: "Hormone Punk",
        image: "/items/drive-discs/hormone-punk.png",
        note: "Recommended 2pc flex for ATK%.",
      },
    ],
    mainStats: [
      "Disk 4: CRIT Rate%",
      "Disk 5: PEN Ratio% > ATK% = Physical DMG%",
      "Disk 6: ATK%",
    ],
    substats: ["CRIT Rate = CRIT DMG", "ATK%", "PEN = ATK"],
    priority: "CRIT > ATK% > PEN",
    skillPriority: [
      "Chain Attack",
      "Special Attack",
      "Assist",
      "Dodge",
      "Basic Attack",
    ],
    endgameStats: [
      "ATK 2400–3000+",
      "CRIT Rate 70–80%+",
      "CRIT DMG 140–160%+",
      "HP 9000+",
      "DEF 800+",
    ],
  },
  teams: [
    {
      id: "syn-dialyn",
      name: "Premium — Dialyn / Astra",
      members: [
        { slug: "corin", name: "Corin", icon: `${base}/icon.png` },
        { name: "Dialyn", icon: "/agents/shared/dialyn-icon.png" },
        { name: "Astra Yao", icon: "/agents/shared/astra-icon.png" },
      ],
      why: "Prydwen: Dialyn is Corin's best Stunner — Physical AA, Ult conversion, stun extension. Astra supplies Quick Assists, Chains, and top Attack buffs for Decibel / Ult every stun.",
    },
    {
      id: "syn-trigger",
      name: "Off-field stun — Trigger",
      members: [
        { slug: "corin", name: "Corin", icon: `${base}/icon.png` },
        { name: "Trigger", icon: "/agents/shared/trigger-icon.png" },
        { name: "Astra Yao", icon: "/agents/shared/astra-icon.png" },
      ],
      why: "Trigger / Ju Fufu leave the window open for Corin field time. Trigger Chain places her behind enemies for Steel Cushion.",
    },
    {
      id: "syn-victoria",
      name: "Victoria — Lycaon / Ellen",
      members: [
        { slug: "corin", name: "Corin", icon: `${base}/icon.png` },
        { name: "Lycaon", icon: "/agents/shared/lycaon-icon.png" },
        { name: "Ellen", icon: "/agents/shared/ellen-icon.png" },
      ],
      why: "Faction / Ice classic — Lycaon stun + Ellen carry flex; Corin as Physical battery or secondary when the house needs her. Accessible Victoria synergy.",
    },
  ],
  lore: [
    {
      id: "l1",
      order: 1,
      title: "Victoria maid",
      summary: "Sorry in advance.",
      body: "Obedient, diligent, always apologizing — and somehow never fails a commission. Official promo calls her the best maid; Corin's side commentary begs them not to send the report.",
    },
    {
      id: "l2",
      order: 2,
      title: "Chainsaw housekeeping",
      summary: "Tool of the trade.",
      body: "Teddy backpack, maid uniform, double ponytails — and an electric chainsaw mistaken for a vacuum. Gemini, Rh-negative. She likes cleaning. She will ask if she can peel an apple with the saw.",
    },
    {
      id: "l3",
      order: 3,
      title: "Taken in",
      summary: "Rina & Lycaon.",
      body: "Sickly before major surgery; Rina and Lycaon took her in. Strawberry mochi still reminds her of friends from before Victoria. Health records hint at how hard that past was.",
    },
    {
      id: "l4",
      order: 4,
      title: "Dead End train",
      summary: "Cut through steel.",
      body: "Lost in Dead End Hollow, she mistook Nekomata and Phaethon for HIA — then carved a train car open with the chainsaw so they could pass. Flawless work. Endless apologies.",
    },
    {
      id: "l5",
      order: 5,
      title: "Ballet Twins",
      summary: "Vouching for Proxies.",
      body: "Met them again in Ballet Twins Hollow and vouched for their trustworthiness. That endorsement let Lycaon connect with Phaethon — and opened Victoria Housekeeping's friendship with the siblings.",
    },
    {
      id: "l6",
      order: 6,
      title: "Now",
      summary: "Reliable, still unsure.",
      body: "One of Victoria's most reliable members who still fears being a burden. Birthday: June 2nd. Height: 141 cm. Tagline: Can someone like me really manage?",
    },
  ],
  relationships: [
    {
      name: "Von Lycaon",
      label: "Butler / guardian",
      icon: "/agents/shared/lycaon-icon.png",
      note: "Took her in with Rina. Frustrated when she undersells her flawless work — still trusts her completely.",
    },
    {
      name: "Alexandrina Sebastiane",
      label: "Miss Rina",
      icon: "/agents/shared/rina-icon.png",
      note: "Took Corin in. Young mistress energy in Mindscape quotes — Corin practices to make her proud.",
    },
    {
      name: "Ellen Joe",
      label: "Victoria coworker",
      icon: "/agents/shared/ellen-icon.png",
      note: "Fellow Victoria Agent — shark naps vs. maid panic; same household energy.",
    },
    {
      name: "Nekomiya Mana",
      label: "Hollow encounter",
      icon: "/agents/nekomiya-mana/icon.png",
      note: "First met across a train car in Dead End — Corin nearly chainsawed the path (and them) open.",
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
