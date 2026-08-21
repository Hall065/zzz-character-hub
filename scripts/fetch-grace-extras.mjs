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
  if (fs.existsSync(dest) && fs.statSync(dest).size > 5000) {
    console.log("skip", destRel);
    return;
  }
  const data = await api({
    action: "query",
    titles: `File:${title}`,
    prop: "imageinfo",
    iiprop: "url|size",
    format: "json",
  });
  const ii = Object.values(data.query.pages)[0].imageinfo?.[0];
  if (!ii?.url) {
    console.log("NO", title);
    return;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(
    dest,
    Buffer.from(await (await fetch(ii.url, { headers: { "User-Agent": UA } })).arrayBuffer()),
  );
  console.log("OK", destRel, (fs.statSync(dest).size / 1024).toFixed(0) + "KB");
}

for (const q of ["ID Grace", "Grace Howard Exclusive", "Agent Grace"]) {
  const data = await api({
    action: "query",
    list: "search",
    srsearch: q,
    srnamespace: "6",
    srlimit: "12",
    format: "json",
  });
  console.log("===", q);
  for (const s of data.query.search || []) console.log(" ", s.title);
}

await dl(
  "Agent Mechanics Intro Grace Howard 3.gif",
  "public/agents/grace/skills/mechanics-3.gif",
);
await dl(
  "Agent Mechanics Intro Grace Howard 4.gif",
  "public/agents/grace/skills/mechanics-4.gif",
);
await dl(
  "Agent Grace Howard Exclusive Skin.gif",
  "public/agents/grace/short-demo.gif",
);
// fallback short-demo
if (!fs.existsSync("public/agents/grace/short-demo.gif")) {
  await dl(
    "Agent Grace Howard Selection Menu.gif",
    "public/agents/grace/short-demo.gif",
  );
}
await dl("ID Grace.png", "public/agents/grace/agent-id.png");
await dl("W-Engine Fusion Compiler Icon.png", "public/items/w-engines/fusion-compiler.png");
await dl("Drive Disc Thunder Metal Icon.png", "public/items/drive-discs/thunder-metal.png");
await dl("Drive Disc Chaos Jazz Icon.png", "public/items/drive-discs/chaos-jazz.png");

for (const [s, d] of [
  ["public/agents/grace/icon.png", "public/agents/shared/grace-icon.png"],
  ["public/agents/anton/icon.png", "public/agents/shared/anton-icon.png"],
  ["public/agents/ben/icon.png", "public/agents/shared/ben-icon.png"],
  ["public/agents/koleda-belobog/icon.png", "public/agents/shared/koleda-icon.png"],
  ["public/agents/rina/icon.png", "public/agents/shared/rina-icon.png"],
  ["public/agents/alexandrina-sebastiane/icon.png", "public/agents/shared/rina-icon.png"],
]) {
  if (fs.existsSync(s)) {
    fs.copyFileSync(s, d);
    console.log("copy", d);
  }
}

console.log("done");
