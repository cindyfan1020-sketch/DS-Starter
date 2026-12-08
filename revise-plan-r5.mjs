import { readFileSync, writeFileSync } from "node:fs";
import { buildCatalog } from "./scripts/lib/catalog.mjs";

const path = "docs/plans/pages/Airbnb.md";
let md = readFileSync(path, "utf8").replace(/^\uFEFF/, "");
const m = md.match(/```page-spec\n([\s\S]*?)\n```/);
if (!m) throw new Error("no page-spec");
const spec = JSON.parse(m[1]);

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

const extras = [
  "home-extra-06728abe",
  "home-extra-1580da47",
  "home-extra-921e1927",
  "home-extra-9d028b17",
  "home-extra-9db303dd",
  "home-extra-a39057f8",
  "home-extra-a5eea07a",
  "home-extra-e3f31d0a",
  "home-extra-ed599235",
];

function ensureHeader(section, pageLayout, prefix) {
  // Replace logo Link children text with logo image as first item; keep Link
  const logo = section.items.find((i) => i.id?.includes("logo") || (i.component === "Link" && i.children?.[0] === "Airbnb"));
  if (logo) {
    if (!section.items.some((i) => i.image === "airbnb-logo")) {
      section.items.unshift({
        id: `${prefix}-logo-img`,
        image: "airbnb-logo",
        alt: "Airbnb logo from Airbnb UI Kit",
      });
    }
  } else if (!section.items.some((i) => i.image === "airbnb-logo")) {
    section.items.unshift({
      id: `${prefix}-logo-img`,
      image: "airbnb-logo",
      alt: "Airbnb logo from Airbnb UI Kit",
    });
  }
  const headerImgs = [
    [`${prefix}-hdr-search`, "header-search-btn", "Search button icon from Airbnb UI Kit"],
    [`${prefix}-hdr-globe`, "header-globe", "Language globe icon from Airbnb UI Kit"],
    [`${prefix}-hdr-menu`, "header-menu", "Menu icon from Airbnb UI Kit"],
    [`${prefix}-hdr-avatar`, "header-avatar", "Profile avatar icon from Airbnb UI Kit"],
  ];
  for (const [id, image, alt] of headerImgs) {
    if (!section.items.some((i) => i.image === image)) {
      section.items.push({ id, image, alt });
    }
  }
  pageLayout[`${prefix}-logo-img`] = {
    width: "calc(var(--spacing) * 25)",
    height: "calc(var(--spacing) * 8)",
    overflow: "hidden",
    display: "block",
  };
  for (const [id] of headerImgs) {
    pageLayout[id] = {
      width: "calc(var(--spacing) * 6)",
      height: "calc(var(--spacing) * 6)",
      overflow: "hidden",
      display: "block",
    };
  }
}

const home = spec.pages.find((p) => p.name === "Home");
const listing = spec.pages.find((p) => p.name === "ListingDetail");
const booking = spec.pages.find((p) => p.name === "BookingConfirmation");

ensureHeader(home.sections.find((s) => s.id === "header"), home.layout, "home");
ensureHeader(listing.sections.find((s) => s.id === "header"), listing.layout, "listing");
ensureHeader(booking.sections.find((s) => s.id === "header"), booking.layout, "booking");

// Home filters: use real property-type SVGs
const filters = home.sections.find((s) => s.id === "filters");
filters.items = filters.items.filter((i) => !(i.image && String(i.image).startsWith("filter-icon")));
const ptypes = [
  ["ptype-house", "House property type icon from Airbnb UI Kit"],
  ["ptype-apartment", "Apartment property type icon from Airbnb UI Kit"],
  ["ptype-guesthouse", "Guesthouse property type icon from Airbnb UI Kit"],
  ["ptype-hotel", "Hotel property type icon from Airbnb UI Kit"],
  ["ptype-extra", "Property type icon from Airbnb UI Kit"],
  ["ptype-house-2", "Property type icon from Airbnb UI Kit"],
];
for (const [image, alt] of ptypes.reverse()) {
  filters.items.unshift({ id: `filter-${image}`, image, alt });
  home.layout[`filter-${image}`] = {
    width: "calc(var(--spacing) * 8)",
    height: "calc(var(--spacing) * 8)",
    overflow: "hidden",
    display: "block",
  };
}

// Stay cards: add second Figma photo (home-extra) per card
const grid = home.sections.find((s) => s.id === "listing-grid");
grid.items.forEach((card, idx) => {
  const extra = extras[idx];
  if (!extra) return;
  if (!card.children.some((c) => c.image === extra)) {
    const photoIdx = card.children.findIndex((c) => c.image);
    card.children.splice(photoIdx + 1, 0, {
      id: `stay-extra-${idx + 1}`,
      image: extra,
      alt: "Additional stay photo from Airbnb UI Kit",
    });
  }
  home.layout[`stay-extra-${idx + 1}`] = {
    width: "calc(var(--spacing) * 70)",
    height: "calc(var(--spacing) * 40)",
    overflow: "hidden",
    display: "block",
  };
});
// 9th extra after grid in pagination section as image
const pag = home.sections.find((s) => s.id === "pagination");
if (pag && !pag.items.some((i) => i.image === extras[8])) {
  pag.items.unshift({
    id: "home-extra-last",
    image: extras[8],
    alt: "Additional Home frame photo from Airbnb UI Kit",
  });
  home.layout["home-extra-last"] = {
    width: "calc(var(--spacing) * 40)",
    height: "calc(var(--spacing) * 40)",
    overflow: "hidden",
    display: "block",
  };
}

// Wire remaining meaningful home-svg icons into footer-bar (skip ultra-thin lines < 300B by name pattern later — include 1-20 as imgs)
const footer = home.sections.find((s) => s.id === "footer-bar");
const meaningfulSvg = [2, 3, 7, 8, 12, 14, 15, 16, 17, 18, 19];
for (const n of meaningfulSvg) {
  const image = `home-svg-${n}`;
  if (!footer.items.some((i) => i.image === image)) {
    footer.items.push({
      id: `home-foot-icon-${n}`,
      image,
      alt: "",
    });
  }
  home.layout[`home-foot-icon-${n}`] = {
    width: "calc(var(--spacing) * 5)",
    height: "calc(var(--spacing) * 5)",
    overflow: "hidden",
    display: "block",
  };
}

// Listing: second host image
const body = listing.sections.find((s) => s.id === "detail-body");
const main = body.items.find((i) => i.id === "main-column");
if (!main.children.some((c) => c.image === "listing-host-alt")) {
  const hp = main.children.findIndex((c) => c.image === "host-portrait");
  if (hp >= 0) {
    main.children.splice(hp + 1, 0, {
      id: "listing-host-alt",
      image: "listing-host-alt",
      alt: "Host alternate portrait from Airbnb UI Kit",
    });
  }
}
listing.layout["listing-host-alt"] = {
  width: "calc(var(--spacing) * 16)",
  height: "calc(var(--spacing) * 16)",
  overflow: "hidden",
  display: "block",
};

// Listing footer icons (subset)
const lfoot = listing.sections.find((s) => s.id === "footer-bar");
for (const n of [2, 12, 15, 16, 17]) {
  const image = `home-svg-${n}`;
  if (!lfoot.items.some((i) => i.image === image)) {
    lfoot.items.push({ id: `listing-foot-icon-${n}`, image, alt: "" });
  }
  listing.layout[`listing-foot-icon-${n}`] = {
    width: "calc(var(--spacing) * 5)",
    height: "calc(var(--spacing) * 5)",
    overflow: "hidden",
    display: "block",
  };
}

// Booking: extra thumb
const conf = booking.sections.find((s) => s.id === "confirmation-body");
const bcard = conf.items.find((i) => i.component === "Card");
if (bcard && !bcard.children.some((c) => c.image === "booking-extra-thumb")) {
  const ti = bcard.children.findIndex((c) => c.image === "booking-thumb");
  bcard.children.splice(ti + 1, 0, {
    id: "booking-extra-thumb",
    image: "booking-extra-thumb",
    alt: "Booking extra thumbnail from Airbnb UI Kit",
  });
}
booking.layout["booking-extra-thumb"] = {
  width: "calc(var(--spacing) * 40)",
  height: "calc(var(--spacing) * 32)",
  overflow: "hidden",
  display: "block",
};
const bfoot = booking.sections.find((s) => s.id === "footer-bar");
for (const n of [2, 12, 15, 16, 17]) {
  const image = `home-svg-${n}`;
  if (!bfoot.items.some((i) => i.image === image)) {
    bfoot.items.push({ id: `booking-foot-icon-${n}`, image, alt: "" });
  }
  booking.layout[`booking-foot-icon-${n}`] = {
    width: "calc(var(--spacing) * 5)",
    height: "calc(var(--spacing) * 5)",
    overflow: "hidden",
    display: "block",
  };
}

const header = `---
kind: page
site: Airbnb
revision: 5
status: approved
source_ref: Figma fWnTnGkosG4zddkOdQ3KHM Home 359:2717 Listing 360:3233 Booking 360:3458 (read-only; CK t85u completeness)
facts_complete: true
open_questions: 0
---

# Website assembly plan

Revision 5 (CK t85u): completeness — wire Airbnb logo, header icons, property-type SVGs, all home-extra photos, booking-extra-thumb, listing-host-alt, remaining meaningful home-svg icons onto matching pages via image slots. Figma untouched. No new components.

| Topic | Evidence | Decision | Status |
|---|---|---|---|
| Completeness | CK t85u | Show every exportable Figma graphic kit allows | closed |
| Logo/header | Header node raw assets | image slots | closed |
| home-extra | Home rawImages | 2nd photo on stay cards + last in pagination | closed |
| No invent | Brief | Kit Card/Tile/Text/img only | closed |

`;

const out = header + "```page-spec\n" + JSON.stringify(spec, null, 2) + "\n```\n";
writeFileSync(path, out);
console.log("rev5 written", out.length);
