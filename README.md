# ZZZ Character Hub

Showcase hub for Zenless Zone Zero agents — landing + per-agent vertical dossiers.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- GSAP (+ ScrollTrigger)
- Lenis (smooth scroll)
- Framer Motion
- Three.js / R3F (light accents only)

## Scripts

```bash
npm run dev
npm run build
npm run start
```

## Structure

```text
src/
├── app/                 # routes: /, /agents, /agents/[slug], /factions, /about
├── components/
│   ├── home/            # landing sections
│   ├── agents/          # roster cards + filters
│   ├── agent/           # dossier sections
│   ├── three/           # optional WebGL accents
│   └── ui/              # Placeholder, headings
├── data/agents/         # one file per agent (+ index)
└── types/agent.ts       # shared content model
```

## Adding an agent

1. Copy `src/data/agents/miyabi.ts` → `src/data/agents/<slug>.ts`
2. Fill fields (theme, skills, build, lore, …)
3. Export it from `src/data/agents/index.ts`

Art stays as `<Placeholder />` until you swap media.

## Routes

| Path | Purpose |
|------|---------|
| `/` | Landing (hero → featured → agents → factions → latest) |
| `/agents` | Full roster + filters |
| `/agents/[slug]` | Vertical dossier with sticky section nav |
| `/factions` | Faction index |
| `/about` | Project notes |

Fan project — not affiliated with miHoYo / HoYoverse.
