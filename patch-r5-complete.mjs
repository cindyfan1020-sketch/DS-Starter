import { readFileSync, writeFileSync } from "node:fs";
import { buildCatalog } from "./scripts/lib/catalog.mjs";
const path = "docs/plans/pages/Airbnb.md";
let md = readFileSync(path, "utf8").replace(/^\uFEFF/, "");
const spec = JSON.parse(md.match(/```page-spec\n([\s\S]*?)\n```/)[1]);
const catalog = await buildCatalog(process.cwd());
for (const name of Object.keys(spec.catalog)) {
  const row = catalog.rows.find((r) => r.name === name);
  spec.catalog[name] = { codeHash: row.hashes.codeHash, cssHash: row.hashes.cssHash, dependencyHash: row.hashes.dependencyHash, tokensHash: row.hashes.tokensHash };
}

const home = spec.pages.find((p) => p.name === "Home");
const listing = spec.pages.find((p) => p.name === "ListingDetail");
const booking = spec.pages.find((p) => p.name === "BookingConfirmation");

function addImgs(section, layout, list, size = 5) {
  for (const [id, image, alt] of list) {
    if (section.items.some((i) => i.image === image || i.id === id)) continue;
    section.items.push({ id, image, alt: alt ?? "" });
    layout[id] = { width: `calc(var(--spacing) * ${size})`, height: `calc(var(--spacing) * ${size})`, overflow: "hidden", display: "block" };
  }
}

const foot = home.sections.find((s) => s.id === "footer-bar");
addImgs(foot, home.layout, [1,4,5,6,9,10,11,13,20].map((n) => [`home-foot-icon-${n}`, `home-svg-${n}`, ""]));

const filters = home.sections.find((s) => s.id === "filters");
addImgs(filters, home.layout, [
  ["filter-icon-heart", "filter-icon-heart", "Heart filter icon from Airbnb UI Kit"],
  ["filter-icon-1", "filter-icon-1", "Filter icon from Airbnb UI Kit"],
  ["filter-icon-2", "filter-icon-2", "Filter icon from Airbnb UI Kit"],
  ["filter-icon-3", "filter-icon-3", "Filter icon from Airbnb UI Kit"],
  ["filter-icon-4", "filter-icon-4", "Filter icon from Airbnb UI Kit"],
], 6);

const main = listing.sections.find((s) => s.id === "detail-body").items.find((i) => i.id === "main-column");
if (!main.children.some((c) => c.image === "listing-extra-photo")) {
  main.children.push({ id: "listing-extra-photo", image: "listing-extra-photo", alt: "Host photo from Airbnb UI Kit" });
  listing.layout["listing-extra-photo"] = { width: "calc(var(--spacing) * 16)", height: "calc(var(--spacing) * 16)", overflow: "hidden", display: "block" };
}
if (!main.children.some((c) => c.image === "listing-avatar-or-amenity-1")) {
  main.children.push({ id: "listing-avatar-or-amenity-1", image: "listing-avatar-or-amenity-1", alt: "Host avatar from Airbnb UI Kit" });
  listing.layout["listing-avatar-or-amenity-1"] = { width: "calc(var(--spacing) * 12)", height: "calc(var(--spacing) * 12)", overflow: "hidden", display: "block" };
}
if (!main.children.some((c) => c.image === "listing-avatar-or-amenity-2")) {
  main.children.push({ id: "listing-avatar-or-amenity-2", image: "listing-avatar-or-amenity-2", alt: "Host avatar alternate from Airbnb UI Kit" });
  listing.layout["listing-avatar-or-amenity-2"] = { width: "calc(var(--spacing) * 12)", height: "calc(var(--spacing) * 12)", overflow: "hidden", display: "block" };
}

// prune bad layout again
function prune(page) {
  const ok = new Set(["root"]);
  for (const s of page.sections) {
    ok.add(s.id);
    const walk = (item) => { if (item.image) ok.add(item.id); for (const c of item.children || []) if (typeof c === "object") walk(c); };
    for (const it of s.items) walk(it);
  }
  for (const k of Object.keys(page.layout || {})) if (!ok.has(k)) delete page.layout[k];
}
prune(home); prune(listing); prune(booking);

const head = `---
kind: page
site: Airbnb
revision: 5
status: approved
source_ref: Figma fWnTnGkosG4zddkOdQ3KHM Home 359:2717 Listing 360:3233 Booking 360:3458 (read-only; CK t85u completeness)
facts_complete: true
open_questions: 0
---

# Website assembly plan

Revision 5 (CK t85u): completeness pass — all exportable Figma photos/icons/logo wired via image slots where kit allows. Figma untouched.

| Topic | Evidence | Decision | Status |
|---|---|---|---|
| Completeness | CK t85u | Wire every my-assets graphic from frames | closed |

`;
writeFileSync(path, head + "```page-spec\n" + JSON.stringify(spec, null, 2) + "\n```\n");
console.log("patched");
