import { readFileSync, writeFileSync } from "node:fs";
import { buildCatalog } from "./scripts/lib/catalog.mjs";

const path = "docs/plans/pages/Airbnb.md";
let md = readFileSync(path, "utf8").replace(/^\uFEFF/, "");
const spec = JSON.parse(md.match(/```page-spec\n([\s\S]*?)\n```/)[1]);
const catalog = await buildCatalog(process.cwd());
for (const name of Object.keys(spec.catalog)) {
  const row = catalog.rows.find((r) => r.name === name);
  if (!row) throw new Error("missing " + name);
  spec.catalog[name] = {
    codeHash: row.hashes.codeHash,
    cssHash: row.hashes.cssHash,
    dependencyHash: row.hashes.dependencyHash,
    tokensHash: row.hashes.tokensHash,
  };
}

function isDumpImage(item) {
  if (!item?.image) return false;
  const img = item.image;
  if (/^home-svg-/.test(img)) return true;
  if (/^home-extra-/.test(img)) return true;
  if (/^filter-icon-/.test(img)) return true;
  if (img === "header-search-btn" || img === "header-globe" || img === "header-menu" || img === "header-avatar") return true;
  if (img === "booking-extra-thumb") return true;
  if (img === "listing-host-alt" || img === "listing-extra-photo") return true;
  if (img === "listing-avatar-or-amenity-1" || img === "listing-avatar-or-amenity-2") return true;
  if (img === "ptype-extra" || img === "ptype-house-2") return true;
  if (img === "icon-heart") return true;
  return false;
}

function walkRemove(items, pred) {
  if (!Array.isArray(items)) return;
  for (let i = items.length - 1; i >= 0; i--) {
    const it = items[i];
    if (typeof it !== "object") continue;
    if (it.children) walkRemove(it.children, pred);
    if (pred(it)) items.splice(i, 1);
  }
}

function cleanHeader(section) {
  walkRemove(section.items, (it) => {
    if (it.image && /^(header-search-btn|header-globe|header-menu|header-avatar)$/.test(it.image)) return true;
    if (/-(hdr-search|hdr-globe|hdr-menu|hdr-avatar)$/.test(it.id || "")) return true;
    return false;
  });
  const hasLogoImg = section.items.some((i) => i.image === "airbnb-logo");
  if (hasLogoImg) {
    walkRemove(section.items, (it) => {
      if (it.component === "Link" && (it.id?.includes("logo") || (Array.isArray(it.children) && it.children[0] === "Airbnb"))) return true;
      return false;
    });
  } else {
    section.items.unshift({
      id: "page-logo-img",
      image: "airbnb-logo",
      alt: "Airbnb logo from Airbnb UI Kit",
    });
  }
}

function pruneLayout(page) {
  const ok = new Set(["root"]);
  for (const s of page.sections) {
    ok.add(s.id);
    const walk = (item) => {
      if (item.image) ok.add(item.id);
      for (const c of item.children || []) if (typeof c === "object") walk(c);
    };
    for (const it of s.items) walk(it);
  }
  for (const k of Object.keys(page.layout || {})) {
    if (!ok.has(k)) delete page.layout[k];
  }
}

function cleanPage(page) {
  for (const s of page.sections) {
    if (s.id === "header") cleanHeader(s);
    walkRemove(s.items, (it) => {
      if (isDumpImage(it)) return true;
      if (/^(home|listing|booking)-foot-icon-/.test(it.id || "")) return true;
      if (/^stay-extra-/.test(it.id || "")) return true;
      if (it.id === "home-extra-last") return true;
      if (/^filter-icon/.test(it.id || "")) return true;
      return false;
    });
    for (const it of s.items) {
      if (it.children) {
        walkRemove(it.children, (ch) => {
          if (isDumpImage(ch)) return true;
          if (/^stay-extra-/.test(ch.id || "")) return true;
          if (ch.image === "booking-extra-thumb") return true;
          if (ch.image === "host-avatar" && page.name === "BookingConfirmation") return true;
          if (ch.image === "icon-heart") return true;
          if (
            ch.image === "listing-host-alt" ||
            ch.image === "listing-extra-photo" ||
            ch.image === "listing-avatar-or-amenity-1" ||
            ch.image === "listing-avatar-or-amenity-2"
          )
            return true;
          return false;
        });
      }
    }
  }

  if (page.name === "ListingDetail") {
    const body = page.sections.find((s) => s.id === "detail-body");
    const main = body?.items?.find((i) => i.id === "main-column");
    const hasSleep2 = page.sections.some((s) => s.id === "sleep-gallery-2");
    if (main && hasSleep2) {
      walkRemove(main.children, (ch) => /^amenity-[123]$/.test(ch.id || ""));
    }
    if (main) {
      let seenHost = false;
      walkRemove(main.children, (ch) => {
        if (ch.image === "host-portrait") {
          if (seenHost) return true;
          seenHost = true;
        }
        return false;
      });
    }
  }

  if (page.name === "Home") {
    const filters = page.sections.find((s) => s.id === "filters");
    walkRemove(filters.items, (it) => it.image === "ptype-extra" || it.image === "ptype-house-2" || /^filter-icon/.test(it.image || ""));
    const want = [
      ["filter-ptype-house", "ptype-house", "House property type icon from Airbnb UI Kit"],
      ["filter-ptype-apartment", "ptype-apartment", "Apartment property type icon from Airbnb UI Kit"],
      ["filter-ptype-guesthouse", "ptype-guesthouse", "Guesthouse property type icon from Airbnb UI Kit"],
      ["filter-ptype-hotel", "ptype-hotel", "Hotel property type icon from Airbnb UI Kit"],
    ];
    for (const [id, image, alt] of [...want].reverse()) {
      if (!filters.items.some((i) => i.image === image)) filters.items.unshift({ id, image, alt });
    }
    const grid = page.sections.find((s) => s.id === "listing-grid");
    for (const card of grid.items) {
      walkRemove(card.children, (ch) => ch.image === "icon-heart" || /^stay-heart-img/.test(ch.id || "") || /^stay-extra-/.test(ch.id || ""));
      for (const ch of card.children || []) {
        if (ch.component === "Text") {
          if (ch.id?.includes("title")) ch.props = { ...ch.props, variant: "title", as: "h2" };
          else
            ch.props = {
              ...ch.props,
              as: "p",
              tone: ch.props?.tone || (ch.id?.includes("price") ? "default" : "secondary"),
              variant: ch.id?.includes("price") ? "body" : ch.props?.variant || "body-sm",
            };
        }
      }
    }
  }

  if (page.name === "BookingConfirmation") {
    const conf = page.sections.find((s) => s.id === "confirmation-body");
    const card = conf?.items?.find((i) => i.component === "Card");
    if (card) walkRemove(card.children, (ch) => ch.image === "booking-extra-thumb" || ch.image === "host-avatar");
  }

  pruneLayout(page);

  const logoId = page.sections.find((s) => s.id === "header")?.items?.find((i) => i.image === "airbnb-logo")?.id;
  if (logoId) {
    page.layout[logoId] = {
      width: "calc(var(--spacing) * 25)",
      height: "calc(var(--spacing) * 8)",
      overflow: "hidden",
      display: "block",
    };
  }
  if (page.name === "Home") {
    for (const it of page.sections.find((s) => s.id === "filters").items) {
      if (it.image?.startsWith("ptype-")) {
        page.layout[it.id] = {
          width: "calc(var(--spacing) * 8)",
          height: "calc(var(--spacing) * 8)",
          overflow: "hidden",
          display: "block",
        };
      }
    }
  }
}

for (const p of spec.pages) cleanPage(p);

const header = `---
kind: page
site: Airbnb
revision: 6
status: approved
source_ref: Figma fWnTnGkosG4zddkOdQ3KHM Home 359:2717 Listing 360:3233 Booking 360:3458 (read-only; CK t86u placement pass)
facts_complete: true
open_questions: 0
---

# Website assembly plan

Revision 6 (CK t86u): placement/layout cleanup — remove completeness dumps (footer icon rows, header chrome extras, home-extra on cards, pagination stray photo, booking double thumb, listing amenity/host dumps). Keep Figma-true assets in correct regions: logo image once, property-type icons, heroes, stay/sleep photos, one host portrait, one booking thumb + aircover. Visual match over 72/72 dump. Figma untouched.

| Topic | Evidence | Decision | Status |
|---|---|---|---|
| Placement | CK t86u + 23:32 screenshots | Remove misplaced dumps; keep frame-true assets | closed |
| Logo | Duplicate text+img | Logo image only | closed |
| Booking card | Figma one thumb | Remove extra thumb/host dump | closed |

`;

writeFileSync(path, header + "```page-spec\n" + JSON.stringify(spec, null, 2) + "\n```\n");
console.log("rev6 written");
for (const p of spec.pages) {
  const imgs = [];
  const walk = (item) => {
    if (item.image) imgs.push(item.image);
    for (const c of item.children || []) if (typeof c === "object") walk(c);
  };
  for (const s of p.sections) for (const it of s.items) walk(it);
  console.log(p.name, [...new Set(imgs)].join(", "));
}
