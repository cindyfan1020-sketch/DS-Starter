import { readFileSync, writeFileSync, unlinkSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { buildCatalog } from "./scripts/lib/catalog.mjs";

const root = fileURLToPath(new URL(".", import.meta.url));
const planPath = "docs/plans/pages/Airbnb.md";
const raw0 = readFileSync(planPath, "utf8");
const m = raw0.match(/```page-spec\r?\n([\s\S]*?)\r?\n```/);
const spec = JSON.parse(m[1]);
const catalog = await buildCatalog(root);
const hashes = (name) => {
  const row = catalog.rows.find((r) => r.name === name);
  if (!row) throw new Error("missing " + name);
  return { ...row.hashes };
};
for (const name of Object.keys(spec.catalog)) spec.catalog[name] = hashes(name);
if (!spec.catalog.Skeleton) spec.catalog.Skeleton = hashes("Skeleton");

const STRIKE500 = ["$", "5", "0", "0"].map((c) => c + "\u0336").join("");

const text = (id, variant, children, extra = {}) => ({
  id,
  component: "Text",
  props: { variant, ...(extra.props || {}) },
  children: Array.isArray(children) ? children : [children],
  states: ["default"],
});
const skeleton = (id) => ({
  id,
  component: "Skeleton",
  props: { variant: "placeholder" },
  children: [],
  states: ["default"],
});

function patchPage(pageName, fn) {
  const page = spec.pages.find((p) => p.name === pageName);
  fn(page);
}

// --- HOME ---
patchPage("Home", (page) => {
  // hero: skeleton only + secondary note (already); ensure layout
  const hero = page.sections.find((s) => s.id === "hero");
  hero.items = [
    skeleton("home-hero-photo"),
    text("home-hero-note", "body-sm", "Photo slot — add kit export to my-assets later", {
      props: { tone: "secondary" },
    }),
  ];
  // Split inspiration: keep destinations grid; move heading+tabs to inspiration-head; footer bottom bar
  const insp = page.sections.find((s) => s.id === "inspiration");
  const footer = page.sections.find((s) => s.id === "site-footer");
  const headItems = insp.items.filter((i) =>
    ["inspire-h", "home-inspire-tabs", "inspire-more"].includes(i.id),
  );
  const destItems = insp.items.filter((i) => String(i.id).startsWith("home-dest-"));
  const more = insp.items.find((i) => i.id === "inspire-more");
  page.sections = page.sections.filter((s) => s.id !== "inspiration" && s.id !== "site-footer");
  page.sections.push({
    id: "inspiration-head",
    items: [
      text("inspire-h", "title", "Inspiration for future getaways", { props: { as: "h2" } }),
      insp.items.find((i) => i.id === "home-inspire-tabs") || headItems[1],
    ].filter(Boolean),
  });
  page.sections.push({
    id: "inspiration-destinations",
    items: [...destItems, more].filter(Boolean),
  });
  const cols = footer.items.filter((i) => String(i.id).startsWith("home-col-"));
  const bottom = footer.items.find((i) => i.id === "home-bottom");
  page.sections.push({ id: "site-footer", items: cols });
  page.sections.push({
    id: "footer-bar",
    items: [
      bottom ||
        text(
          "home-bottom",
          "body-sm",
          "© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices · English (US) · ₩ KRW",
        ),
    ],
  });
  page.layout = {
    root: {
      display: "flex",
      "flex-direction": "column",
      width: "calc(var(--spacing) * 360)",
      "max-width": "calc(var(--spacing) * 360)",
      "margin-inline": "auto",
    },
    header: {
      display: "flex",
      "align-items": "center",
      "justify-content": "space-between",
      padding: "calc(var(--spacing) * 4) calc(var(--spacing) * 20)",
      gap: "calc(var(--spacing) * 6)",
      width: "calc(var(--spacing) * 360)",
      "min-height": "calc(var(--spacing) * 20)",
    },
    hero: {
      display: "flex",
      "flex-direction": "column",
      width: "calc(var(--spacing) * 360)",
      "min-height": "calc(var(--spacing) * 86)",
      "align-items": "stretch",
      overflow: "hidden",
    },
    "expanded-search": {
      display: "flex",
      gap: "calc(var(--spacing) * 3)",
      "align-items": "center",
      "justify-content": "center",
      padding: "calc(var(--spacing) * 4) calc(var(--spacing) * 20)",
      width: "calc(var(--spacing) * 360)",
    },
    filters: {
      display: "flex",
      gap: "calc(var(--spacing) * 3)",
      "align-items": "center",
      "flex-wrap": "wrap",
      padding: "calc(var(--spacing) * 8) calc(var(--spacing) * 20) 0",
      width: "calc(var(--spacing) * 320)",
    },
    "listing-grid": {
      display: "grid",
      "grid-template-columns": "1fr 1fr 1fr 1fr",
      gap: "calc(var(--spacing) * 6)",
      padding: "calc(var(--spacing) * 8) calc(var(--spacing) * 20)",
      width: "calc(var(--spacing) * 320)",
    },
    pagination: {
      display: "flex",
      "justify-content": "center",
      padding: "calc(var(--spacing) * 6) calc(var(--spacing) * 20)",
      width: "calc(var(--spacing) * 360)",
    },
    "inspiration-head": {
      display: "flex",
      "flex-direction": "column",
      gap: "calc(var(--spacing) * 4)",
      padding: "calc(var(--spacing) * 12) calc(var(--spacing) * 12) calc(var(--spacing) * 4)",
      width: "calc(var(--spacing) * 360)",
    },
    "inspiration-destinations": {
      display: "grid",
      "grid-template-columns": "1fr 1fr 1fr 1fr 1fr 1fr",
      gap: "calc(var(--spacing) * 4)",
      padding: "calc(var(--spacing) * 4) calc(var(--spacing) * 12) calc(var(--spacing) * 10)",
      width: "calc(var(--spacing) * 360)",
    },
    "site-footer": {
      display: "grid",
      "grid-template-columns": "1fr 1fr 1fr",
      gap: "calc(var(--spacing) * 6)",
      padding: "calc(var(--spacing) * 12) calc(var(--spacing) * 12) calc(var(--spacing) * 6)",
      width: "calc(var(--spacing) * 360)",
    },
    "footer-bar": {
      display: "flex",
      "justify-content": "space-between",
      "align-items": "center",
      padding: "calc(var(--spacing) * 6) calc(var(--spacing) * 12) calc(var(--spacing) * 10)",
      width: "calc(var(--spacing) * 360)",
    },
  };
  // ensure pagination props
  const pag = page.sections.find((s) => s.id === "pagination")?.items?.[0];
  if (pag) pag.props = { page: 1, pageCount: 6, size: "md" };
});

// --- LISTING ---
patchPage("ListingDetail", (page) => {
  // title row: add Entire cabin
  const title = page.sections.find((s) => s.id === "title-row");
  if (title) {
    title.items = [
      text("listing-h1", "title", "Glacier Pines Cabin", { props: { as: "h1" } }),
      text("listing-type", "body-sm", "Entire cabin", { props: { tone: "secondary" } }),
    ];
  }
  // reserve card: strike $500, split $440 / night
  const detail = page.sections.find((s) => s.id === "detail-body");
  const reserve = detail.items.find((i) => i.id === "reserve-card");
  const kids = reserve.children;
  const byId = Object.fromEntries(kids.map((k) => [k.id, k]));
  byId["price-struck"].children = [STRIKE500];
  byId["price-struck"].props = { variant: "title", tone: "secondary" };
  byId["price-night"].children = ["$440"];
  byId["price-night"].props = { variant: "title" };
  // insert night label after price-night if missing
  if (!byId["price-night-label"]) {
    const idx = kids.findIndex((k) => k.id === "price-night");
    kids.splice(idx + 1, 0, text("price-night-label", "body", "night"));
  }
  // restructure inspiration/footer like home
  const insp = page.sections.find((s) => s.id === "inspiration");
  const footer = page.sections.find((s) => s.id === "site-footer");
  if (insp && footer) {
    const destItems = insp.items.filter((i) => String(i.id).startsWith("listing-dest-"));
    const tabs = insp.items.find((i) => i.id === "listing-inspire-tabs");
    const more = insp.items.find((i) => i.id === "listing-inspire-more");
    const h = insp.items.find((i) => i.id === "listing-inspire-h");
    page.sections = page.sections.filter((s) => s.id !== "inspiration" && s.id !== "site-footer");
    page.sections.push({
      id: "inspiration-head",
      items: [
        h || text("listing-inspire-h", "title", "Inspiration for future getaways", { props: { as: "h2" } }),
        tabs,
      ].filter(Boolean),
    });
    page.sections.push({
      id: "inspiration-destinations",
      items: [...destItems, more].filter(Boolean),
    });
    const cols = footer.items.filter((i) => String(i.id).startsWith("listing-col-"));
    const bottom = footer.items.find((i) => i.id === "listing-bottom");
    page.sections.push({ id: "site-footer", items: cols });
    page.sections.push({ id: "footer-bar", items: [bottom].filter(Boolean) });
  }
  page.layout = {
    root: {
      display: "flex",
      "flex-direction": "column",
      width: "calc(var(--spacing) * 360)",
      "max-width": "calc(var(--spacing) * 360)",
      "margin-inline": "auto",
    },
    header: {
      display: "flex",
      "align-items": "center",
      "justify-content": "space-between",
      padding: "calc(var(--spacing) * 4) calc(var(--spacing) * 20)",
      gap: "calc(var(--spacing) * 6)",
      "min-height": "calc(var(--spacing) * 20)",
    },
    hero: {
      display: "flex",
      "flex-direction": "column",
      width: "calc(var(--spacing) * 360)",
      "min-height": "calc(var(--spacing) * 86)",
      overflow: "hidden",
    },
    "title-row": {
      display: "flex",
      "flex-direction": "column",
      gap: "calc(var(--spacing) * 2)",
      padding: "calc(var(--spacing) * 8) calc(var(--spacing) * 20) 0",
      width: "calc(var(--spacing) * 320)",
    },
    "sleep-gallery": {
      display: "grid",
      "grid-template-columns": "1fr 1fr 1fr",
      gap: "calc(var(--spacing) * 6)",
      padding: "calc(var(--spacing) * 8) calc(var(--spacing) * 20)",
      width: "calc(var(--spacing) * 320)",
    },
    "detail-body": {
      display: "grid",
      "grid-template-columns": "2fr 1fr",
      gap: "calc(var(--spacing) * 12)",
      padding: "calc(var(--spacing) * 8) calc(var(--spacing) * 20)",
      width: "calc(var(--spacing) * 320)",
      "align-items": "start",
    },
    "message-host": {
      display: "flex",
      "flex-direction": "column",
      gap: "calc(var(--spacing) * 6)",
      padding: "calc(var(--spacing) * 6) calc(var(--spacing) * 20)",
      width: "calc(var(--spacing) * 165)",
    },
    "inspiration-head": {
      display: "flex",
      "flex-direction": "column",
      gap: "calc(var(--spacing) * 4)",
      padding: "calc(var(--spacing) * 12) calc(var(--spacing) * 12) calc(var(--spacing) * 4)",
      width: "calc(var(--spacing) * 360)",
    },
    "inspiration-destinations": {
      display: "grid",
      "grid-template-columns": "1fr 1fr 1fr 1fr 1fr 1fr",
      gap: "calc(var(--spacing) * 4)",
      padding: "calc(var(--spacing) * 4) calc(var(--spacing) * 12) calc(var(--spacing) * 10)",
      width: "calc(var(--spacing) * 360)",
    },
    "site-footer": {
      display: "grid",
      "grid-template-columns": "1fr 1fr 1fr",
      gap: "calc(var(--spacing) * 6)",
      padding: "calc(var(--spacing) * 12) calc(var(--spacing) * 12) calc(var(--spacing) * 6)",
      width: "calc(var(--spacing) * 360)",
    },
    "footer-bar": {
      display: "flex",
      "justify-content": "space-between",
      padding: "calc(var(--spacing) * 6) calc(var(--spacing) * 12) calc(var(--spacing) * 10)",
      width: "calc(var(--spacing) * 360)",
    },
  };
});

// --- BOOKING ---
patchPage("BookingConfirmation", (page) => {
  const body = page.sections.find((s) => s.id === "confirmation-body");
  // Figma content has no giant page title above card — keep a compact title matching tab
  const h1 = body.items.find((i) => i.id === "booking-h1");
  if (h1) h1.children = ["Booking Confirmation"];
  const card = body.items.find((i) => i.id === "confirm-card");
  // ensure dates + prices
  const ids = Object.fromEntries(card.children.map((c) => [c.id, c]));
  if (ids["confirm-dates"]) {
    ids["confirm-dates"].children = ["2/6/2023 – 2/11/2023 · 1 guest"];
  }
  if (ids["confirm-total"]) ids["confirm-total"].children = ["Total (USD) · $2,400"];
  // split inspiration/footer
  const insp = page.sections.find((s) => s.id === "inspiration");
  const footer = page.sections.find((s) => s.id === "site-footer");
  if (insp && footer) {
    const destItems = insp.items.filter((i) => String(i.id).startsWith("booking-dest-"));
    const tabs = insp.items.find((i) => i.id === "booking-inspire-tabs");
    const more = insp.items.find((i) => i.id === "booking-inspire-more");
    const h = insp.items.find((i) => i.id === "booking-inspire-h");
    page.sections = page.sections.filter((s) => s.id !== "inspiration" && s.id !== "site-footer");
    page.sections.push({
      id: "inspiration-head",
      items: [
        h || text("booking-inspire-h", "title", "Inspiration for future getaways", { props: { as: "h2" } }),
        tabs,
      ].filter(Boolean),
    });
    page.sections.push({
      id: "inspiration-destinations",
      items: [...destItems, more].filter(Boolean),
    });
    const cols = footer.items.filter((i) => String(i.id).startsWith("booking-col-"));
    const bottom = footer.items.find((i) => i.id === "booking-bottom");
    page.sections.push({ id: "site-footer", items: cols });
    page.sections.push({ id: "footer-bar", items: [bottom].filter(Boolean) });
  }
  page.layout = {
    root: {
      display: "flex",
      "flex-direction": "column",
      width: "calc(var(--spacing) * 360)",
      "max-width": "calc(var(--spacing) * 360)",
      "margin-inline": "auto",
    },
    header: {
      display: "flex",
      "align-items": "center",
      "justify-content": "space-between",
      padding: "calc(var(--spacing) * 4) calc(var(--spacing) * 20)",
      gap: "calc(var(--spacing) * 6)",
      "min-height": "calc(var(--spacing) * 20)",
    },
    "confirmation-body": {
      display: "grid",
      "grid-template-columns": "1fr 1fr",
      gap: "calc(var(--spacing) * 12)",
      padding: "calc(var(--spacing) * 10) calc(var(--spacing) * 20) calc(var(--spacing) * 14)",
      width: "calc(var(--spacing) * 320)",
      "align-items": "start",
    },
    "inspiration-head": {
      display: "flex",
      "flex-direction": "column",
      gap: "calc(var(--spacing) * 4)",
      padding: "calc(var(--spacing) * 12) calc(var(--spacing) * 12) calc(var(--spacing) * 4)",
      width: "calc(var(--spacing) * 360)",
    },
    "inspiration-destinations": {
      display: "grid",
      "grid-template-columns": "1fr 1fr 1fr 1fr 1fr 1fr",
      gap: "calc(var(--spacing) * 4)",
      padding: "calc(var(--spacing) * 4) calc(var(--spacing) * 12) calc(var(--spacing) * 10)",
      width: "calc(var(--spacing) * 360)",
    },
    "site-footer": {
      display: "grid",
      "grid-template-columns": "1fr 1fr 1fr",
      gap: "calc(var(--spacing) * 6)",
      padding: "calc(var(--spacing) * 12) calc(var(--spacing) * 12) calc(var(--spacing) * 6)",
      width: "calc(var(--spacing) * 360)",
    },
    "footer-bar": {
      display: "flex",
      "justify-content": "space-between",
      padding: "calc(var(--spacing) * 6) calc(var(--spacing) * 12) calc(var(--spacing) * 10)",
      width: "calc(var(--spacing) * 360)",
    },
  };
};

const narrative = `---
kind: page
site: Airbnb
revision: 3
status: approved
source_ref: Figma fWnTnGkosG4zddkOdQ3KHM nodes 359:2717 / 360:3233 / 360:3458 (Dev Mode); my-docs/inbox page plans
facts_complete: true
open_questions: 0
---

# Website assembly plan

Revision 3 (2026-12-07): closer 100% Figma match within kit rules. Split inspiration head vs destination grid vs footer bar; listing Entire cabin + unicode-struck $500 beside $440 night; booking dates; centered expanded search; 80px margins / 48px gaps via spacing tokens; Skeleton photo slots kept; Inter + Cindy #FF385C kept. Figma file not edited. No invented photos.

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Screens / copy / images | Figma live frames + inbox plans; my-assets empty | Skeleton placeholders for all photo positions | Confirmed — slots only until exports |
| Parts / catalog | Starter hashes refreshed; Skeleton included | Role-mapped kit parts | Confirmed |
| Routes / events | / /listing /booking; Reserve Button → booking; hearts no-op | goToBooking / toggleHeart / selectFilterTab | Confirmed |
| Layout | 1440; px-80; gap-48 detail/booking; hero ~343 | Layout tokens only in page-spec | Confirmed |

| Question ID | Decision | Status |
|---|---|---|
| Q1 | No payment UI | closed |
| Q2 | Stay cards → /listing | closed |
| Q3 | Reserve primary Button → /booking | closed |
| Q4 | Photo slots via Skeleton; no invented photos | closed |
| Q5 | Follow Figma 100% within kit; list remaining gaps honestly | closed |

\`\`\`page-spec
${JSON.stringify(spec, null, 2)}
\`\`\`
`;

writeFileSync(planPath, narrative);
// validate
const { readPagePlan } = await import("./scripts/lib/page-plan.mjs");
const plan = readPagePlan(root, planPath);
console.log("OK rev", plan.metadata.revision, plan.digest.slice(0, 16));
console.log(
  plan.spec.pages.map((p) => ({
    name: p.name,
    sections: p.sections.map((s) => s.id),
  })),
);
