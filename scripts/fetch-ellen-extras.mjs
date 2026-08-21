import fs from "node:fs";
import path from "node:path";

const API = "https://zenless-zone-zero.fandom.com/api.php";
const UA = "ZZZCharacterHub/0.1";

async function api(params) {
  const u = new URL(API);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, String(v));
  return (await fetch(u, { headers: { "User-Agent": UA } })).json();
}

async function dl(title, destRel) {
  const dest = path.join(process.cwd(), destRel);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) {
    console.log("skip", destRel);
    return;
  }
  const data = await api({
    action: "query",
    titles: `File:${title}`,
    prop: "imageinfo",
    iiprop: "url",
    format: "json",
  });
  const url = Object.values(data.query.pages)[0].imageinfo?.[0]?.url;
  if (!url) {
    console.log("NO", title);
    return;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(
    dest,
    Buffer.from(await (await fetch(url, { headers: { "User-Agent": UA } })).arrayBuffer()),
  );
  console.log("OK", destRel, (fs.statSync(dest).size / 1024).toFixed(0) + "KB");
}

await dl(
  "Agent Mechanics Intro Ellen Joe 3.gif",
  "public/agents/ellen/short-demo.gif",
);
await dl(
  "Agent Mechanics Intro Ellen Joe 4.gif",
  "public/agents/ellen/skills/mechanics-4.gif",
);
await dl(
  "Ellen's New Mechanics Guide 3.gif",
  "public/agents/ellen/skills/new-mechanics.gif",
);
await dl(
  "A Dream Come True at Last Ellen Joe.gif",
  "public/agents/ellen/dream-come-true.gif",
);

const intro = "public/agents/ellen/introduction.png";
if (!fs.existsSync(intro)) {
  fs.copyFileSync("public/agents/ellen/portrait.png", intro);
  console.log("copied intro from portrait");
}

for (const [s, d] of [
  ["public/agents/ellen/icon.png", "public/agents/shared/ellen-icon.png"],
  ["public/agents/soukaku/icon.png", "public/agents/shared/soukaku-icon.png"],
]) {
  if (fs.existsSync(s)) {
    fs.copyFileSync(s, d);
    console.log("copy", d);
  } else console.log("miss", s);
}

console.log("done");
