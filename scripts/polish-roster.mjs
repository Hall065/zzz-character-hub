/**
 * Second pass: fill missing covers with Portrait, clean names, map dossier slugs.
 * Usage: node scripts/polish-roster.mjs
 */
import fs from "node:fs";
import path from "node:path";

const API = "https://zenless-zone-zero.fandom.com/api.php";
const UA = "ZZZCharacterHub/0.1 (fan showcase; local asset mirror)";

const DOSSIER_MAP = {
  "anby-demara": "anby",
  "anton-ivanov": "anton",
  "ben-bigger": "ben",
  "billy-kid": "billy",
  "corin-wickes": "corin",
  "ellen-joe": "ellen",
  "grace-howard": "grace",
  "hoshimi-miyabi": "miyabi",
  "jane-doe": "jane",
};

// Known wiki portrait filename overrides (brief / alt names)
const PORTRAIT_FILE = {
  "ellen-joe": "Agent Ellen Joe Portrait.png",
  "jane-doe": "Agent Jane Doe Portrait.png",
  "hoshimi-miyabi": "Agent Miyabi Portrait.png",
  "asaba-harumasa": "Agent Asaba Harumasa Portrait.png",
  "nekomiya-mana": "Agent Nekomiya Mana Portrait.png",
  "soldier-11": "Agent Soldier 11 Portrait.png",
  "soldier-0-anby": "Agent Soldier 0 - Anby Portrait.png",
  "von-lycaon": "Agent Von Lycaon Portrait.png",
  "zhu-yuan": "Agent Zhu Yuan Portrait.png",
  "tsukishiro-yanagi": "Agent Tsukishiro Yanagi Portrait.png",
  "alexandrina-sebastiane": "Agent Alexandrina Sebastiane Portrait.png",
};

function decode(s) {
  return String(s || "")
    .replace(/&shy;/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/<!--.*?-->/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

async function api(params) {
  const url = new URL(API);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`API ${res.status}`);
  return res.json();
}

async function resolveUrl(fileTitle) {
  const title = fileTitle.startsWith("File:") ? fileTitle : `File:${fileTitle}`;
  const data = await api({
    action: "query",
    prop: "imageinfo",
    iiprop: "url",
    format: "json",
    titles: title,
  });
  const page = Object.values(data.query?.pages ?? {})[0];
  return page?.imageinfo?.[0]?.url ?? null;
}

async function download(url, dest) {
  if (fs.existsSync(dest) && fs.statSync(dest).size > 2000) return "skip";
  const original = url.includes("?")
    ? `${url}&format=original`
    : `${url}?format=original`;
  const res = await fetch(original, {
    headers: { "User-Agent": UA, Accept: "image/*,*/*" },
  });
  if (!res.ok) throw new Error(`dl ${res.status}`);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
  return "ok";
}

async function searchPortrait(fullName, codename) {
  const queries = [
    `Agent ${fullName} Portrait`,
    `Agent ${codename} Portrait`,
    `"${fullName}" Portrait`,
  ];
  for (const q of queries) {
    const search = await api({
      action: "query",
      list: "search",
      srsearch: q,
      srnamespace: "6",
      srlimit: "8",
      format: "json",
    });
    for (const s of search.query?.search ?? []) {
      const t = s.title.replace(/^File:/, "");
      if (/Portrait\.png$/i.test(t) && !/Dynamic|Mindscape|Icon/i.test(t)) {
        return t;
      }
    }
  }
  return null;
}

async function main() {
  const jsonPath = path.join(process.cwd(), "src", "data", "roster.generated.json");
  const roster = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

  for (const agent of roster) {
    agent.codename = decode(agent.codename);
    agent.fullName = decode(agent.fullName);
    agent.faction = decode(agent.faction);

    if (!agent.codename || agent.codename.startsWith("<")) {
      agent.codename = agent.fullName.split(" ")[0];
    }

    const dossierSlug = DOSSIER_MAP[agent.slug];
    agent.hasDossier = Boolean(dossierSlug);
    agent.dossierSlug = dossierSlug ?? null;

    // Reuse local dossier media folders when present
    if (dossierSlug) {
      const intro = path.join(process.cwd(), "public", "agents", dossierSlug, "introduction.png");
      const portrait = path.join(process.cwd(), "public", "agents", dossierSlug, "portrait.png");
      const sel = path.join(process.cwd(), "public", "agents", dossierSlug, "selection-menu.gif");
      if (fs.existsSync(intro)) agent.media.introduction = `/agents/${dossierSlug}/introduction.png`;
      else if (fs.existsSync(portrait)) agent.media.introduction = `/agents/${dossierSlug}/portrait.png`;
      if (fs.existsSync(sel)) agent.media.selectionMenu = `/agents/${dossierSlug}/selection-menu.gif`;
    }

    const outDir = path.join(process.cwd(), "public", "agents", agent.slug);
    const introDest = path.join(outDir, "introduction.png");
    const coverDest = path.join(outDir, "cover.png");

    const hasIntro =
      agent.media.introduction &&
      fs.existsSync(path.join(process.cwd(), "public", agent.media.introduction.replace(/^\//, "")));

    if (!hasIntro) {
      let file =
        PORTRAIT_FILE[agent.slug] ??
        (await searchPortrait(agent.fullName, agent.codename));
      if (file) {
        const url = await resolveUrl(file);
        if (url) {
          try {
            await download(url, coverDest);
            agent.media.introduction = `/agents/${agent.slug}/cover.png`;
            console.log(`cover ${agent.codename} ← ${file}`);
          } catch (e) {
            console.warn(`fail ${agent.codename}`, e.message);
          }
        }
      } else {
        console.warn(`no cover ${agent.codename} (${agent.fullName})`);
      }
    } else if (!agent.media.introduction.includes("introduction") && fs.existsSync(introDest)) {
      agent.media.introduction = `/agents/${agent.slug}/introduction.png`;
    }
  }

  // Drop garbage entries
  const cleaned = roster.filter(
    (a) => a.fullName && !a.fullName.includes("Agent") && a.slug.length > 1,
  );

  fs.writeFileSync(jsonPath, JSON.stringify(cleaned, null, 2));
  console.log(
    `\nDone. ${cleaned.length} agents. covers: ${cleaned.filter((a) => a.media.introduction).length}, sel: ${cleaned.filter((a) => a.media.selectionMenu).length}`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
