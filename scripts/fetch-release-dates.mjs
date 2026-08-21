import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const API = "https://zenless-zone-zero.fandom.com/api.php";
const rosterPath = path.join(__dirname, "../src/data/roster.generated.json");

async function api(params) {
  const u = new URL(API);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, String(v));
  const r = await fetch(u, { headers: { "User-Agent": "ZZZCharacterHub/0.1" } });
  if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
  return r.json();
}

function parseReleaseDate(text) {
  const m = text.match(/\|\s*releaseDate\s*=\s*([^\n|{]+)/i);
  return (m?.[1] || "").trim() || null;
}

const roster = JSON.parse(fs.readFileSync(rosterPath, "utf8"));

for (let i = 0; i < roster.length; i += 10) {
  const batch = roster.slice(i, i + 10);
  const data = await api({
    action: "query",
    prop: "revisions",
    rvprop: "content",
    rvslots: "main",
    format: "json",
    titles: batch.map((a) => a.fullName).join("|"),
  });
  for (const page of Object.values(data.query?.pages || {})) {
    const text = page.revisions?.[0]?.slots?.main?.["*"] || "";
    const agent = roster.find((a) => a.fullName === page.title);
    if (agent) agent.releaseDate = parseReleaseDate(text);
  }
}

const dated = roster
  .filter((a) => a.releaseDate)
  .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));

console.log("dated", dated.length);
console.log(
  dated
    .slice(0, 10)
    .map((a) => `${a.releaseDate} ${a.codename}`)
    .join("\n"),
);
console.log(
  "undated",
  roster.filter((a) => !a.releaseDate).map((a) => a.codename).join(", ") || "none",
);

fs.writeFileSync(rosterPath, JSON.stringify(roster, null, 2));
console.log("updated", rosterPath);
