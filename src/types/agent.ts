export type Attribute =
  | "Ice"
  | "Fire"
  | "Electric"
  | "Physical"
  | "Ether"
  | "Wind"
  | "Frost"
  | "Honed Edge"
  | "Auric Ink"
  | "Lumiflux";

export type Specialty =
  | "Attack"
  | "Stun"
  | "Anomaly"
  | "Support"
  | "Defense"
  | "Rupture";

export type Rank = "S" | "A";

export type AgentTheme = {
  primary: string;
  secondary: string;
  background: string;
  accent: string;
  muted: string;
  particles: "ice" | "graffiti" | "water" | "sparks" | "void";
  motion: "smooth" | "sharp" | "fluid" | "chaotic";
};

export type SkillKind =
  | "normal"
  | "special"
  | "ex"
  | "chain"
  | "ultimate"
  | "core"
  | "assist"
  | "dodge"
  | "additional";

export type Skill = {
  id: string;
  kind: SkillKind;
  name: string;
  description: string;
  media?: string;
  stats?: {
    dmg?: string;
    daze?: string;
    energy?: string;
  };
};

export type WEngineRec = {
  tier: "best" | "signature" | "recommended" | "f2p";
  name: string;
  rarity: 5 | 4 | 3;
  note: string;
  image?: string;
  /** Prydwen-style relative performance labels when available */
  dazeScore?: string;
  dmgScore?: string;
};

export type DriveDiscSet = {
  pieces: 4 | 2;
  name: string;
  note: string;
  rank?: number;
  image?: string;
};

export type BuildGuide = {
  wEngines: WEngineRec[];
  driveDiscs: DriveDiscSet[];
  mainStats: string[];
  substats: string[];
  priority: string;
  skillPriority?: string[];
  endgameStats?: string[];
};

export type TeamMember = {
  /** Known roster slug when available */
  slug?: string;
  name: string;
  icon?: string;
};

export type TeamComp = {
  id: string;
  name: string;
  members: TeamMember[];
  why: string;
};

export type LoreEvent = {
  id: string;
  order: number;
  title: string;
  summary: string;
  body: string;
};

export type Relationship = {
  agentSlug?: string;
  name: string;
  label: string;
  note: string;
  icon?: string;
};

export type GalleryItem = {
  id: string;
  label: string;
  kind: "portrait" | "splash" | "combat" | "promo" | "animation" | "city";
  src?: string;
};

/** Local paths under /public, usually filled from the ZZZ Fandom /Media page. */
export type AgentMedia = {
  portrait?: string;
  icon?: string;
  /** Circular Agent Focus icon (wiki / in-game). */
  circleIcon?: string;
  /** Agent Focus item art (device with portrait) — Mindscape Cinema core. */
  agentFocus?: string;
  /** Official Agent ID nameplate art from the wiki (ID {Name}.png). */
  agentId?: string;
  /** Mindscape Cinema disc art (Default plate) used as circular core. */
  mindscapeDisc?: string;
  card?: string;
  combat?: string;
  city?: string;
  introduction?: string;
  /** Selection Menu idle GIF — used on roster card hover. */
  selectionMenu?: string;
  /** Full-bleed hero backdrop (photo / GIF). Prefer video when available. */
  heroBackground?: string;
  /** Looping MP4/WebM for the hero backdrop (sharper than tiny Signal Search GIFs). */
  heroBackgroundVideo?: string;
  /** Foreground character art in the hero (splash / portrait preferred) */
  heroCharacter?: string;
  wikiMediaUrl?: string;
};

export type AgentReview = {
  tier?: string;
  roleLabel?: string;
  summary: string;
  pros: string[];
  cons: string[];
  updated?: string;
};

export type PlaystyleGuide = {
  overview: string;
  comboWithEnergy: string[];
  comboWithoutEnergy: string[];
  tips: string[];
};

export type Mindscape = {
  level: number;
  title: string;
  effect: string;
  /** Optional small icon / node art */
  image?: string;
  /** Full-bleed cinema background for this mindscape */
  background?: string;
};

export type AgentSources = {
  prydwen?: string;
  wiki?: string;
  wikiLore?: string;
  wikiMedia?: string;
};

export type Agent = {
  slug: string;
  codename: string;
  fullName: string;
  number: string;
  faction: string;
  rank: Rank;
  attribute: Attribute;
  specialty: Specialty;
  tagline: string;
  summary: string;
  featured?: boolean;
  latest?: boolean;
  theme: AgentTheme;
  media?: AgentMedia;
  sources?: AgentSources;
  review?: AgentReview;
  playstyle?: PlaystyleGuide;
  mindscapes?: Mindscape[];
  skills: Skill[];
  build: BuildGuide;
  teams: TeamComp[];
  lore: LoreEvent[];
  relationships: Relationship[];
  gallery: GalleryItem[];
};
