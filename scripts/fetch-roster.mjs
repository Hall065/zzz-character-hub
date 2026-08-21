/**
 * Build the full playable roster from the ZZZ Fandom wiki.
 * Downloads Introduction + Selection Menu per agent and writes src/data/roster.generated.json
 *
 * Usage: node scripts/fetch-roster.mjs
 */
import fs from "node:fs";
import path from "node:path";

const API = "https://zenless-zone-zero.fandom.com/api.php";
const UA = "ZZZCharacterHub/0.1 (fan showcase; local asset mirror)";

const ATTR_COLORS = {
  Physical: { primary: "#ff6b9d", background: "#14070c", accent: "#ffb020" },
  Fire: { primary: "#ff6b3d", background: "#140805", accent: "#ffb347" },
  Ice: { primary: "#7ec8ff", background: "#061018", accent: "#b8e0ff" },
  Electric: { primary: "#b6ff4a", background: "#070e08", accent: "#d6ff3d" },
  Ether: { primary: "#c084fc", background: "#0c0614", accent: "#e9d5ff" },
  Wind: { primary: "#5eead4", background: "#061412", accent: "#99f6e4" },
  Frost: { primary: "#a5f3fc", background: "#051016", accent: "#cffafe" },
  "Honed Edge": { primary: "#fca5a5", background: "#140808", accent: "#fecaca" },
  "Auric Ink": { primary: "#fcd34d", background: "#120e05", accent: "#fde68a" },
  Lumiflux: { primary: "#f9a8d4", background: "#120814", accent: "#fbcfe8" },
};

async function api(params) {
  const url = new URL(API);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`API ${res.status}`);
  return res.json();
}

async function listCategory(cmtitle, cmtype = "page") {
  const titles = [];
  let cmcontinue;
  do {
    const data = await api({
      action: "query",
      list: "categorymembers",
      cmtitle,
      cmtype,
      cmlimit: "500",
      format: "json",
      ...(cmcontinue ? { cmcontinue } : {}),
    });
    titles.push(...(data.query?.categorymembers ?? []).map((m) => m.title));
    cmcontinue = data.continue?.cmcontinue;
  } while (cmcontinue);
  return titles;
}

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/["']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function codenameFrom(fullName) {
  // Prefer last token for western names; keep known multi-word codes
  const parts = fullName.replace(/"/g, "").split(/\s+/);
  if (fullName.includes("Soldier 0")) return "Soldier 0 - Anby";
  if (fullName.includes("Orphie")) return "Orphie & Magus";
  if (fullName.startsWith("Starlight")) return "Billy";
  return parts[parts.length - 1] === "Demara" || parts.length === 1
    ? parts[0]
    : parts[0].length <= 3
      ? parts.slice(0, 2).join(" ")
      : parts[0];
}

async function resolveImageUrls(titles) {
  const map = new Map();
  for (let i = 0; i < titles.length; i += 40) {
    const batch = titles.slice(i, i + 40);
    const data = await api({
      action: "query",
      prop: "imageinfo",
      iiprop: "url|size|mime",
      format: "json",
      titles: batch.join("|"),
    });
    for (const page of Object.values(data.query?.pages ?? {})) {
      if (page.imageinfo?.[0]?.url) map.set(page.title, page.imageinfo[0]);
    }
  }
  return map;
}

async function download(url, dest) {
  if (fs.existsSync(dest) && fs.statSync(dest).size > 2000) return "skip";
  const original = url.includes("?")
    ? `${url}&format=original`
    : `${url}?format=original`;
  const res = await fetch(original, {
    headers: { "User-Agent": UA, Accept: "image/*,*/*" },
  });
  if (!res.ok) throw new Error(`Download ${res.status}`);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
  return "ok";
}

async function main() {
  console.log("Listing playable agents…");
  const playable = (await listCategory("Category:Playable Agents")).filter(
    (t) => !t.includes("/"),
  );

  const attributes = [
    "Physical",
    "Fire",
    "Ice",
    "Electric",
    "Ether",
    "Wind",
    "Frost",
    "Honed Edge",
    "Auric Ink",
    "Lumiflux",
  ];
  const specialties = ["Attack", "Stun", "Anomaly", "Support", "Defense", "Rupture"];
  const ranks = ["S-Rank Agents", "A-Rank Agents"];

  const attrMap = new Map();
  for (const a of attributes) {
    const members = await listCategory(`Category:${a} Attribute Agents`);
    for (const m of members) attrMap.set(m, a);
    console.log(`  attr ${a}: ${members.length}`);
  }

  const specMap = new Map();
  for (const s of specialties) {
    const members = await listCategory(`Category:${s} Specialty Agents`);
    for (const m of members) specMap.set(m, s);
    console.log(`  specialty ${s}: ${members.length}`);
  }

  const rankMap = new Map();
  for (const r of ranks) {
    const members = await listCategory(`Category:${r}`);
    for (const m of members) rankMap.set(m, r.startsWith("S") ? "S" : "A");
    console.log(`  ${r}: ${members.length}`);
  }

  // Faction: read from each page (batch) — optional fallback "Unknown"
  const factionMap = new Map();
  console.log("Fetching factions from pages…");
  for (let i = 0; i < playable.length; i += 10) {
    const batch = playable.slice(i, i + 10);
    const data = await api({
      action: "query",
      prop: "revisions",
      rvprop: "content",
      rvslots: "main",
      format: "json",
      titles: batch.join("|"),
    });
    for (const page of Object.values(data.query?.pages ?? {})) {
      const text = page.revisions?.[0]?.slots?.main?.["*"] ?? "";
      const m = text.match(/\|\s*faction\s*=\s*([^\n|{]+)/i);
      if (m) factionMap.set(page.title, m[1].trim());
      const brief = text.match(/\|\s*brief_name\s*=\s*([^\n|{]+)/i);
      if (brief) factionMap.set(`${page.title}::__brief`, brief[1].trim());
    }
  }

  const roster = [];
  let index = 1;

  for (const fullName of playable.sort((a, b) => a.localeCompare(b))) {
    const slug = slugify(fullName);
    const brief = factionMap.get(`${fullName}::__brief`);
    const codename = brief || codenameFrom(fullName);
    const attribute = attrMap.get(fullName) ?? "Physical";
    const specialty = specMap.get(fullName) ?? "Attack";
    const rank = rankMap.get(fullName) ?? "A";
    const faction = factionMap.get(fullName) ?? "New Eridu";
    const colors = ATTR_COLORS[attribute] ?? ATTR_COLORS.Physical;

    const outDir = path.join(process.cwd(), "public", "agents", slug);
    fs.mkdirSync(outDir, { recursive: true });

    // Find media files in agent image category
    const catTitles = [
      `Category:${fullName}`,
      `Category:Agent ${fullName}`,
    ];
    let files = [];
    for (const cat of [
      `Category:Agent ${fullName}`,
      // images often under CharacterName images via media page files
    ]) {
      try {
        files = await listCategory(cat, "file");
        if (files.length) break;
      } catch {
        /* ignore */
      }
    }

    // Fallback: search by filename patterns via allimages prefix
    const wanted = {
      introduction: null,
      selection: null,
      icon: null,
    };

    // Query specific file titles directly (reliable naming convention)
    const candidates = [
      `File:Agent ${fullName} Introduction.png`,
      `File:Agent ${codename} Introduction.png`,
      `File:Agent ${fullName} Selection Menu.gif`,
      `File:Agent ${codename} Selection Menu.gif`,
      `File:Agent ${fullName} Icon.png`,
      `File:Agent ${codename} Icon.png`,
    ];
    // Also try brief name variants for Soldier 0 etc.
    if (fullName !== codename) {
      candidates.push(
        `File:Agent ${fullName.replace(/ - /g, " ")} Introduction.png`,
      );
    }

    const urls = await resolveImageUrls(candidates);
    for (const [title, info] of urls) {
      if (/Introduction\.png$/i.test(title)) wanted.introduction = info.url;
      if (/Selection Menu\.gif$/i.test(title)) wanted.selection = info.url;
      if (/Icon\.png$/i.test(title) && !/Circle/i.test(title))
        wanted.icon = info.url;
    }

    // Broader search if missing
    if (!wanted.introduction || !wanted.selection) {
      const search = await api({
        action: "query",
        list: "search",
        srsearch: `Agent ${fullName} Introduction`,
        srnamespace: "6",
        srlimit: "10",
        format: "json",
      });
      const hits = (search.query?.search ?? []).map((s) => `File:${s.title.replace(/^File:/, "")}`);
      const more = await resolveImageUrls(hits);
      for (const [title, info] of more) {
        if (!wanted.introduction && /Introduction\.png$/i.test(title))
          wanted.introduction = info.url;
        if (!wanted.selection && /Selection Menu\.gif$/i.test(title))
          wanted.selection = info.url;
      }
    }

    if (!wanted.selection) {
      const search = await api({
        action: "query",
        list: "search",
        srsearch: `"Selection Menu" ${codename}`,
        srnamespace: "6",
        srlimit: "10",
        format: "json",
      });
      const hits = (search.query?.search ?? []).map(
        (s) => `File:${s.title.replace(/^File:/, "")}`,
      );
      const more = await resolveImageUrls(hits);
      for (const [title, info] of more) {
        if (/Selection Menu\.gif$/i.test(title) && title.includes(codename.split(" ")[0])) {
          wanted.selection = info.url;
          break;
        }
      }
    }

    const media = {};
    try {
      if (wanted.introduction) {
        const dest = path.join(outDir, "introduction.png");
        await download(wanted.introduction, dest);
        media.introduction = `/agents/${slug}/introduction.png`;
      }
      if (wanted.selection) {
        const dest = path.join(outDir, "selection-menu.gif");
        await download(wanted.selection, dest);
        media.selectionMenu = `/agents/${slug}/selection-menu.gif`;
      }
      if (wanted.icon) {
        const dest = path.join(outDir, "icon.png");
        await download(wanted.icon, dest);
        media.icon = `/agents/${slug}/icon.png`;
      }
    } catch (err) {
      console.warn(`  media fail ${fullName}:`, err.message);
    }

    console.log(
      `${String(index).padStart(2, "0")} ${codename.padEnd(18)} ${attribute.padEnd(12)} ${specialty.padEnd(10)} intro=${!!media.introduction} sel=${!!media.selectionMenu}`,
    );

    roster.push({
      slug,
      codename,
      fullName,
      number: String(index).padStart(2, "0"),
      faction,
      rank,
      attribute,
      specialty,
      tagline: "",
      theme: {
        primary: colors.primary,
        secondary: colors.accent,
        background: colors.background,
        accent: colors.accent,
        muted: "#8b9bb0",
        particles: "void",
        motion: "sharp",
      },
      media,
      hasDossier: ["anby", "miyabi", "jane", "ellen"].includes(slug),
    });
    index += 1;
  }

  const outJson = path.join(process.cwd(), "src", "data", "roster.generated.json");
  fs.writeFileSync(outJson, JSON.stringify(roster, null, 2));
  console.log(`\nWrote ${roster.length} agents → ${outJson}`);
  console.log(
    `With intro: ${roster.filter((r) => r.media.introduction).length}, with selection: ${roster.filter((r) => r.media.selectionMenu).length}`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
