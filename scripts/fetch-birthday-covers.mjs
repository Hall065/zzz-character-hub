/**
 * Download birthday artwork for every roster agent and point card covers at it.
 * Prefers 2026 → 2025 → 2024, then any "Birthday … Artwork.png" (not "Artwork 2").
 *
 * Usage: node scripts/fetch-birthday-covers.mjs
 */
import fs from "node:fs";
import path from "node:path";

const API = "https://zenless-zone-zero.fandom.com/api.php";
const UA = "ZZZCharacterHub/0.1 (fan showcase; local asset mirror)";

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
  if (fs.existsSync(dest) && fs.statSync(dest).size > 5000) return "skip";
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

function scoreTitle(title, fullName, codename) {
  const t = title.replace(/^File:/, "");
  if (!/Birthday/i.test(t) || !/Artwork\.png$/i.test(t)) return -1;
  if (/Artwork 2\.png$/i.test(t)) return -1; // secondary crop / alt
  if (/HoYoFair|Calendar|Wallpaper|Lantern/i.test(t)) return -1;

  const nameHit =
    t.includes(fullName) ||
    t.includes(codename) ||
    (codename.length > 3 && t.includes(codename.split(" ")[0]));
  if (!nameHit) return -1;

  let score = 10;
  if (/2026/.test(t)) score += 30;
  else if (/2025/.test(t)) score += 20;
  else if (/2024/.test(t)) score += 10;
  if (t.startsWith(`${fullName} Birthday`) || t.startsWith(`${codename} Birthday`))
    score += 5;
  return score;
}

async function findBirthday(fullName, codename) {
  const queries = [
    `"${fullName}" Birthday Artwork`,
    `"${codename}" Birthday Artwork`,
    `${fullName} Birthday 2026`,
    `${codename} Birthday 2026`,
  ];
  const seen = new Set();
  const candidates = [];

  for (const q of queries) {
    const search = await api({
      action: "query",
      list: "search",
      srsearch: q,
      srnamespace: "6",
      srlimit: "15",
      format: "json",
    });
    for (const s of search.query?.search ?? []) {
      if (seen.has(s.title)) continue;
      seen.add(s.title);
      const score = scoreTitle(s.title, fullName, codename);
      if (score > 0) candidates.push({ title: s.title, score });
    }
  }

  candidates.sort((a, b) => b.score - a.score);
  return candidates[0]?.title ?? null;
}

async function main() {
  const jsonPath = path.join(process.cwd(), "src", "data", "roster.generated.json");
  const roster = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

  // Reuse dossier birthday folders when present
  const dossierBirthday = {
    anby: "anby",
    miyabi: "miyabi",
    jane: "jane",
    ellen: "ellen",
  };

  let ok = 0;
  let miss = 0;

  for (const agent of roster) {
    const outDir = path.join(process.cwd(), "public", "agents", agent.slug);
    const dest = path.join(outDir, "birthday.png");

    // Prefer existing dossier birthday-2026 / 2025
    const dossier = agent.dossierSlug && dossierBirthday[agent.dossierSlug];
    if (dossier) {
      for (const year of ["2026", "2025"]) {
        const local = path.join(
          process.cwd(),
          "public",
          "agents",
          dossier,
          `birthday-${year}.png`,
        );
        if (fs.existsSync(local)) {
          fs.mkdirSync(outDir, { recursive: true });
          fs.copyFileSync(local, dest);
          agent.media.birthday = `/agents/${agent.slug}/birthday.png`;
          console.log(`copy ${agent.codename} ← ${dossier}/birthday-${year}.png`);
          ok += 1;
          break;
        }
      }
      if (agent.media.birthday) continue;
    }

    const file = await findBirthday(agent.fullName, agent.codename);
    if (!file) {
      console.warn(`miss ${agent.codename} (${agent.fullName})`);
      miss += 1;
      continue;
    }

    const url = await resolveUrl(file);
    if (!url) {
      console.warn(`no url ${agent.codename} ← ${file}`);
      miss += 1;
      continue;
    }

    try {
      const status = await download(url, dest);
      agent.media.birthday = `/agents/${agent.slug}/birthday.png`;
      console.log(`${status} ${agent.codename} ← ${file.replace(/^File:/, "")}`);
      ok += 1;
    } catch (e) {
      console.warn(`fail ${agent.codename}`, e.message);
      miss += 1;
    }
  }

  fs.writeFileSync(jsonPath, JSON.stringify(roster, null, 2));
  console.log(`\nBirthday covers: ${ok} ok, ${miss} missing`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
