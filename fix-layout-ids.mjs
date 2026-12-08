import { readFileSync, writeFileSync } from "node:fs";
const path = "docs/plans/pages/Airbnb.md";
let md = readFileSync(path, "utf8").replace(/^\uFEFF/, "");
const spec = JSON.parse(md.match(/```page-spec\n([\s\S]*?)\n```/)[1]);

function collect(page) {
  const sections = new Set(["root"]);
  const images = new Set();
  for (const s of page.sections) {
    sections.add(s.id);
    const walk = (item) => {
      if (item.image) images.add(item.id);
      for (const c of item.children || []) if (typeof c === "object") walk(c);
    };
    for (const it of s.items) walk(it);
  }
  const allowed = new Set([...sections, ...images]);
  const bad = Object.keys(page.layout || {}).filter((k) => !allowed.has(k));
  return { bad, allowed: allowed.size, layout: Object.keys(page.layout || {}).length };
}

for (const p of spec.pages) {
  const r = collect(p);
  console.log(p.name, "bad", r.bad.join(", ") || "(none)", "layout", r.layout);
  // prune bad
  for (const k of r.bad) delete p.layout[k];
}

const header = md.slice(0, md.indexOf("```page-spec"));
// bump note only keep rev5
const out = header.replace(/revision: 5/, "revision: 5") + "```page-spec\n" + JSON.stringify(spec, null, 2) + "\n```\n";
writeFileSync(path, out);
console.log("pruned ok");
