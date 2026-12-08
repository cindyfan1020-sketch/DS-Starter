import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { buildCatalog } from "./scripts/lib/catalog.mjs";

const path = "docs/plans/pages/Airbnb.md";
const md = readFileSync(path, "utf8");
const m = md.match(/```page-spec\n([\s\S]*?)\n```/);
if (!m) throw new Error("no page-spec");
const spec = JSON.parse(m[1]);

const catalog = await buildCatalog(process.cwd());
const names = Object.keys(spec.catalog);
for (const name of names) {
  const row = catalog.rows.find((r) => r.name === name);
  if (!row) throw new Error("missing catalog " + name);
  spec.catalog[name] = {
    codeHash: row.hashes.codeHash,
    cssHash: row.hashes.cssHash,
    dependencyHash: row.hashes.dependencyHash,
    tokensHash: row.hashes.tokensHash,
  };
}

function text(id, variant, children, extra = {}) {
  return {
    id,
    component: "Text",
    props: { variant, ...extra.props },
    children: [children],
    states: ["default"],
  };
}

function fixStayCard(card) {
  if (!card?.children) return;
  for (const ch of card.children) {
    if (ch.component !== "Text") continue;
    if (ch.id?.includes("title")) {
      ch.props = { ...ch.props, variant: "title", as: "h2" };
    } else {
      ch.props = { ...ch.props, as: "p", tone: ch.props?.tone || (ch.id?.includes("price") ? "default" : "secondary") };
      if (ch.id?.includes("price")) ch.props.variant = "body";
      else ch.props.variant = ch.props.variant || "body-sm";
    }
  }
  // Prefer heart image sibling before IconButton if present
  const heartBtn = card.children.find((c) => c.id?.includes("heart"));
  if (heartBtn && !card.children.some((c) => c.image === "icon-heart")) {
    const idx = card.children.indexOf(heartBtn);
    card.children.splice(idx, 0, {
      id: heartBtn.id.replace("heart", "heart-img"),
      image: "icon-heart",
      alt: "",
    });
  }
}

const home = spec.pages.find((p) => p.name === "Home");
const listing = spec.pages.find((p) => p.name === "ListingDetail");
const booking = spec.pages.find((p) => p.name === "BookingConfirmation");

// Home stay cards: block text
const grid = home.sections.find((s) => s.id === "listing-grid");
for (const card of grid.items) fixStayCard(card);

// Home filters: prepend Figma property-type icon images
const filters = home.sections.find((s) => s.id === "filters");
const filterImgs = [
  ["filter-pt-1", "filter-icon-1", "Property type icon from Airbnb UI Kit"],
  ["filter-pt-2", "filter-icon-2", "Property type icon from Airbnb UI Kit"],
  ["filter-pt-3", "filter-icon-3", "Property type icon from Airbnb UI Kit"],
  ["filter-pt-4", "filter-icon-4", "Property type icon from Airbnb UI Kit"],
];
const already = new Set(filters.items.filter((i) => i.image).map((i) => i.image));
for (const [id, image, alt] of filterImgs) {
  if (!already.has(image)) filters.items.unshift({ id, image, alt });
}

// Home layout: slightly larger card photo area via stay-photo sizes; ensure filter icons sized
home.layout = home.layout || {};
for (let i = 1; i <= 8; i++) {
  home.layout[`stay-photo-${i}`] = {
    width: "calc(var(--spacing) * 70)",
    height: "calc(var(--spacing) * 64)",
    overflow: "hidden",
    display: "block",
  };
  home.layout[`stay-heart-img-${i}`] = {
    width: "calc(var(--spacing) * 5)",
    height: "calc(var(--spacing) * 5)",
    overflow: "hidden",
  };
}
for (let i = 1; i <= 4; i++) {
  home.layout[`filter-pt-${i}`] = {
    width: "calc(var(--spacing) * 8)",
    height: "calc(var(--spacing) * 8)",
    overflow: "hidden",
  };
}
home.layout["listing-grid"] = {
  display: "grid",
  "grid-template-columns": "1fr 1fr 1fr 1fr",
  gap: "calc(var(--spacing) * 6)",
  padding: "calc(var(--spacing) * 8) calc(var(--spacing) * 20)",
  width: "calc(var(--spacing) * 320)",
  "align-items": "start",
};

// Listing: sleep-gallery-2 section
const sleepIdx = listing.sections.findIndex((s) => s.id === "sleep-gallery");
if (!listing.sections.some((s) => s.id === "sleep-gallery-2")) {
  const sleep2 = {
    id: "sleep-gallery-2",
    items: [1, 2, 3].map((n) => ({
      id: `sleep2-${n}`,
      component: "Card",
      props: {},
      children: [
        {
          id: `sleep2-${n}-photo`,
          image: `sleep-row2-${n}`,
          alt: `Sleep area photo ${n} from Airbnb UI Kit`,
        },
        text(`sleep2-${n}-title`, "body", n === 3 ? "Bedroom 3" : `Bedroom ${n}`, { props: { as: "p" } }),
        text(`sleep2-${n}-bed`, "body-sm", n === 1 ? "1 queen bed" : n === 2 ? "1 single bed" : "1 sofa bed", {
          props: { as: "p", tone: "secondary" },
        }),
      ],
      states: ["default"],
    })),
  };
  listing.sections.splice(sleepIdx + 1, 0, sleep2);
}

listing.layout["sleep-gallery-2"] = {
  display: "grid",
  "grid-template-columns": "1fr 1fr 1fr",
  gap: "calc(var(--spacing) * 6)",
  padding: "calc(var(--spacing) * 4) calc(var(--spacing) * 20) calc(var(--spacing) * 8)",
  width: "calc(var(--spacing) * 320)",
};
for (let n = 1; n <= 3; n++) {
  listing.layout[`sleep2-${n}-photo`] = {
    width: "calc(var(--spacing) * 48)",
    height: "calc(var(--spacing) * 36)",
    overflow: "hidden",
    display: "block",
  };
}

// Listing: host portrait in main-column before reviews
const body = listing.sections.find((s) => s.id === "detail-body");
const main = body.items.find((i) => i.id === "main-column");
if (!main.children.some((c) => c.image === "host-portrait" || c.id === "host-portrait")) {
  const revIdx = main.children.findIndex((c) => c.id === "reviews-h");
  const hostBlock = [
    { id: "host-portrait", image: "host-portrait", alt: "Host portrait from Airbnb UI Kit" },
    text("host-label", "body", "Host", { props: { as: "p" } }),
    text("host-name", "body-sm", "Superhost", { props: { as: "p", tone: "secondary" } }),
  ];
  if (revIdx >= 0) main.children.splice(revIdx, 0, ...hostBlock);
  else main.children.push(...hostBlock);
}
listing.layout["host-portrait"] = {
  width: "calc(var(--spacing) * 16)",
  height: "calc(var(--spacing) * 16)",
  overflow: "hidden",
  display: "block",
};

// Listing: amenity cards get sleep-row photos too (match Figma small sleep cards in detail)
for (const [n, img] of [
  [1, "sleep-row2-1"],
  [2, "sleep-row2-2"],
  [3, "sleep-row2-3"],
]) {
  const a = main.children.find((c) => c.id === `amenity-${n}`);
  if (a && !a.children.some((c) => c.image)) {
    a.children.unshift({
      id: `amenity-${n}-photo`,
      image: img,
      alt: `Amenity sleep photo ${n} from Airbnb UI Kit`,
    });
  }
  listing.layout[`amenity-${n}-photo`] = {
    width: "calc(var(--spacing) * 40)",
    height: "calc(var(--spacing) * 28)",
    overflow: "hidden",
    display: "block",
  };
}

// Reserve + listing texts as block
function walkTextAsP(node) {
  if (!node || typeof node !== "object") return;
  if (node.component === "Text") {
    const as = node.props?.as;
    if (!as || as === "span") node.props = { ...node.props, as: "p" };
  }
  for (const ch of node.children || []) if (typeof ch === "object") walkTextAsP(ch);
}
walkTextAsP(body);
for (const s of listing.sections) for (const it of s.items) walkTextAsP(it);

// Keep title-row headings as h1/h2
const titleRow = listing.sections.find((s) => s.id === "title-row");
if (titleRow) {
  for (const it of titleRow.items) {
    if (it.component === "Text" && it.props?.variant === "title") it.props.as = "h1";
  }
}

// Star icon near reserve rating
const reserve = body.items.find((i) => i.id === "reserve-card");
if (reserve && !reserve.children.some((c) => c.image === "icon-star")) {
  const ri = reserve.children.findIndex((c) => c.id === "reserve-rating");
  if (ri >= 0) {
    reserve.children.splice(ri, 0, { id: "reserve-star", image: "icon-star", alt: "" });
  }
}
listing.layout["reserve-star"] = {
  width: "calc(var(--spacing) * 3)",
  height: "calc(var(--spacing) * 3)",
  overflow: "hidden",
};

// Booking: optional extra thumb + block text + star
const conf = booking.sections.find((s) => s.id === "confirmation-body");
if (conf) {
  for (const it of conf.items) walkTextAsP(it);
  const card = conf.items.find((i) => i.component === "Card");
  if (card && !card.children.some((c) => c.image === "booking-extra-thumb")) {
    // keep booking-thumb; add host avatar small if useful
    if (!card.children.some((c) => c.image === "host-avatar")) {
      const afterThumb = card.children.findIndex((c) => c.image === "booking-thumb");
      card.children.splice(afterThumb + 1, 0, {
        id: "booking-host-avatar",
        image: "host-avatar",
        alt: "Host avatar from Airbnb UI Kit",
      });
    }
  }
  booking.layout = booking.layout || {};
  booking.layout["booking-host-avatar"] = {
    width: "calc(var(--spacing) * 10)",
    height: "calc(var(--spacing) * 10)",
    overflow: "hidden",
    display: "block",
  };
}
for (const s of booking.sections) for (const it of s.items || []) walkTextAsP(it);
for (const s of home.sections) for (const it of s.items || []) walkTextAsP(it);
// restore logo/link texts that should stay inline? Link children are fine. Text as p in header may stack - header is flex row so p is ok as flex items.

const header = `
---
kind: page
site: Airbnb
revision: 4
status: approved
source_ref: Figma fWnTnGkosG4zddkOdQ3KHM Home 359:2717 Listing 360:3233 Booking 360:3458 (read-only; CK t84u continue to match)
facts_complete: true
open_questions: 0
---

# Website assembly plan

Revision 4 (CK t84u): wire remaining Figma exports that belong on frames (2nd sleep row, host portrait/avatar, filter icons, heart/star images); fix stay-card cramped meta via Text as=p; layout polish. Figma file not edited. No new components. Unicode strike kept for $500.

| Topic | Evidence | Decision | Status |
|---|---|---|---|
| Images | Figma rawImages + svg→images | Wire sleep-row2, host, filter icons, heart/star | closed |
| Stay meta jam | Text default span inside Tile | as=p block lines | closed |
| No payment | Brief | Summary only | closed |
| Reserve | Figma CTA | Button → /booking | closed |
| 100% kit-legal | CK t84u | Honest leftover gaps | closed |

`;

const out = header + "```page-spec\n" + JSON.stringify(spec, null, 2) + "\n```\n";
writeFileSync(path, out);
const digest = createHash("sha256").update(out).digest("hex");
console.log("wrote rev4", path, "bytes", out.length, "digest", digest.slice(0, 16));
