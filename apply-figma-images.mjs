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
for (const name of Object.keys(spec.catalog)) {
  const row = catalog.rows.find((r) => r.name === name);
  if (row) spec.catalog[name] = { ...row.hashes };
}

const STRIKE500 = ["$", "5", "0", "0"].map((c) => c + "\u0336").join("");
const img = (id, image, alt) => ({ id, image, alt });
const text = (id, variant, children, props = {}) => ({
  id,
  component: "Text",
  props: { variant, ...props },
  children: Array.isArray(children) ? children : [children],
  states: ["default"],
});

function walkReplace(items, replacer) {
  return items.map((item) => {
    if (item.image) return item;
    if (item.children) {
      return { ...item, children: item.children.map((c) => (typeof c === "string" ? c : walkReplace([c], replacer)[0])) };
    }
    return replacer(item) ?? item;
  });
}

const stayImages = [
  "stay-1-glacier-pines",
  "stay-2-groveland",
  "stay-3-sf-private",
  "stay-4-groveland",
  "stay-5-sf-private",
  "stay-6-groveland",
  "stay-7-glacier-pines",
  "stay-8-groveland",
];

const home = spec.pages.find((p) => p.name === "Home");
// hero
const hero = home.sections.find((s) => s.id === "hero");
hero.items = [
  img("home-hero-photo", "home-hero", "Large building by water at dusk from Airbnb UI Kit"),
];
// listing grid: replace Skeleton stay-photo-N with image
const grid = home.sections.find((s) => s.id === "listing-grid");
grid.items = grid.items.map((tile, i) => {
  const kids = (tile.children || []).filter((c) => !(c.component === "Skeleton") && !(c.id && String(c.id).startsWith("stay-photo")));
  return {
    ...tile,
    children: [img(`stay-photo-${i + 1}`, stayImages[i], `${tile.children?.find((c) => c.id?.startsWith("stay-title"))?.children?.[0] || "Stay"} photo from Airbnb UI Kit`), ...kids],
  };
});
// pagination fix
const pag = home.sections.find((s) => s.id === "pagination")?.items?.[0];
if (pag?.props) {
  delete pag.props.pageSize;
  delete pag.props.totalItems;
  pag.props.pageCount = 6;
  pag.props.page = 1;
  pag.props.size = "md";
}

// Split home inspiration/footer if still combined
function splitInspFooter(page, prefix) {
  const insp = page.sections.find((s) => s.id === "inspiration");
  const footer = page.sections.find((s) => s.id === "site-footer");
  if (!insp || !footer) return;
  const destItems = insp.items.filter((i) => String(i.id).includes("-dest-"));
  const tabs = insp.items.find((i) => String(i.id).includes("inspire-tabs"));
  const more = insp.items.find((i) => String(i.id).includes("inspire-more") || i.id === "inspire-more");
  const h = insp.items.find((i) => i.id === "inspire-h" || String(i.id).endsWith("inspire-h"));
  page.sections = page.sections.filter((s) => s.id !== "inspiration" && s.id !== "site-footer" && s.id !== "inspiration-head" && s.id !== "inspiration-destinations" && s.id !== "footer-bar");
  page.sections.push({
    id: "inspiration-head",
    items: [h || text(`${prefix}-inspire-h`, "title", "Inspiration for future getaways", { as: "h2" }), tabs].filter(Boolean),
  });
  page.sections.push({ id: "inspiration-destinations", items: [...destItems, more].filter(Boolean) });
  const cols = footer.items.filter((i) => String(i.id).includes("-col-"));
  const bottom = footer.items.find((i) => String(i.id).includes("bottom"));
  page.sections.push({ id: "site-footer", items: cols });
  if (bottom) page.sections.push({ id: "footer-bar", items: [bottom] });
}
splitInspFooter(home, "home");

home.layout = {
  root: { display: "flex", "flex-direction": "column", width: "calc(var(--spacing) * 360)", "max-width": "calc(var(--spacing) * 360)", "margin-inline": "auto" },
  header: { display: "flex", "align-items": "center", "justify-content": "space-between", padding: "calc(var(--spacing) * 4) calc(var(--spacing) * 20)", gap: "calc(var(--spacing) * 6)", "min-height": "calc(var(--spacing) * 20)" },
  hero: { display: "flex", width: "calc(var(--spacing) * 360)", "min-height": "calc(var(--spacing) * 86)", overflow: "hidden" },
  "home-hero-photo": { width: "calc(var(--spacing) * 360)", height: "calc(var(--spacing) * 86)", overflow: "hidden" },
  "expanded-search": { display: "flex", gap: "calc(var(--spacing) * 3)", "align-items": "center", "justify-content": "center", padding: "calc(var(--spacing) * 4) calc(var(--spacing) * 20)" },
  filters: { display: "flex", gap: "calc(var(--spacing) * 3)", "align-items": "center", "flex-wrap": "wrap", padding: "calc(var(--spacing) * 8) calc(var(--spacing) * 20) 0", width: "calc(var(--spacing) * 320)" },
  "listing-grid": { display: "grid", "grid-template-columns": "1fr 1fr 1fr 1fr", gap: "calc(var(--spacing) * 6)", padding: "calc(var(--spacing) * 8) calc(var(--spacing) * 20)", width: "calc(var(--spacing) * 320)" },
  pagination: { display: "flex", "justify-content": "center", padding: "calc(var(--spacing) * 6) calc(var(--spacing) * 20)" },
  "inspiration-head": { display: "flex", "flex-direction": "column", gap: "calc(var(--spacing) * 4)", padding: "calc(var(--spacing) * 12) calc(var(--spacing) * 12) calc(var(--spacing) * 4)", width: "calc(var(--spacing) * 360)" },
  "inspiration-destinations": { display: "grid", "grid-template-columns": "1fr 1fr 1fr 1fr 1fr 1fr", gap: "calc(var(--spacing) * 4)", padding: "calc(var(--spacing) * 4) calc(var(--spacing) * 12) calc(var(--spacing) * 10)", width: "calc(var(--spacing) * 360)" },
  "site-footer": { display: "grid", "grid-template-columns": "1fr 1fr 1fr", gap: "calc(var(--spacing) * 6)", padding: "calc(var(--spacing) * 12) calc(var(--spacing) * 12) calc(var(--spacing) * 6)", width: "calc(var(--spacing) * 360)" },
  "footer-bar": { display: "flex", "justify-content": "space-between", padding: "calc(var(--spacing) * 6) calc(var(--spacing) * 12) calc(var(--spacing) * 10)", width: "calc(var(--spacing) * 360)" },
};
for (let i = 1; i <= 8; i++) {
  home.layout[`stay-photo-${i}`] = { width: "calc(var(--spacing) * 70)", height: "calc(var(--spacing) * 64)", overflow: "hidden" };
}

const listing = spec.pages.find((p) => p.name === "ListingDetail");
const lhero = listing.sections.find((s) => s.id === "hero");
lhero.items = [img("listing-hero-photo", "listing-hero", "Glacier Pines Cabin hero from Airbnb UI Kit")];
const title = listing.sections.find((s) => s.id === "title-row");
if (title) {
  title.items = [
    text("listing-h1", "title", "Glacier Pines Cabin", { as: "h1" }),
    text("listing-type", "body-sm", "Entire cabin", { tone: "secondary" }),
  ];
}
const sleep = listing.sections.find((s) => s.id === "sleep-gallery");
const sleepImgs = ["sleep-bedroom-1", "sleep-bedroom-2", "sleep-living-room"];
const sleepAlts = ["Bedroom 1", "Bedroom 2", "Living room"];
sleep.items = sleep.items.map((card, i) => {
  const kids = (card.children || []).filter((c) => c.component !== "Skeleton" && !(c.id && String(c.id).includes("photo")));
  return { ...card, children: [img(`sleep-${i + 1}-photo`, sleepImgs[i], `${sleepAlts[i]} photo from Airbnb UI Kit`), ...kids] };
});
const detail = listing.sections.find((s) => s.id === "detail-body");
const reserve = detail.items.find((i) => i.id === "reserve-card");
if (reserve) {
  const struck = reserve.children.find((c) => c.id === "price-struck");
  if (struck) {
    struck.children = [STRIKE500];
    struck.props = { variant: "title", tone: "secondary" };
  }
  const night = reserve.children.find((c) => c.id === "price-night");
  if (night) night.children = ["$440 night"];
  // ensure Reserve is Button
  const link = reserve.children.find((c) => c.id === "reserve-link" || c.id === "reserve-btn");
  if (link && link.component === "Link") {
    link.id = "reserve-btn";
    link.component = "Button";
    link.props = { variant: "primary", size: "l" };
    delete link.props?.href;
    link.bindings = { onClick: { name: "goToBooking", purpose: "Navigate to Booking Confirmation at /booking" } };
  }
}
splitInspFooter(listing, "listing");
listing.layout = {
  root: { display: "flex", "flex-direction": "column", width: "calc(var(--spacing) * 360)", "max-width": "calc(var(--spacing) * 360)", "margin-inline": "auto" },
  header: { display: "flex", "align-items": "center", "justify-content": "space-between", padding: "calc(var(--spacing) * 4) calc(var(--spacing) * 20)", gap: "calc(var(--spacing) * 6)", "min-height": "calc(var(--spacing) * 20)" },
  hero: { display: "flex", width: "calc(var(--spacing) * 360)", "min-height": "calc(var(--spacing) * 86)", overflow: "hidden" },
  "listing-hero-photo": { width: "calc(var(--spacing) * 360)", height: "calc(var(--spacing) * 86)", overflow: "hidden" },
  "title-row": { display: "flex", "flex-direction": "column", gap: "calc(var(--spacing) * 2)", padding: "calc(var(--spacing) * 8) calc(var(--spacing) * 20) 0", width: "calc(var(--spacing) * 320)" },
  "sleep-gallery": { display: "grid", "grid-template-columns": "1fr 1fr 1fr", gap: "calc(var(--spacing) * 6)", padding: "calc(var(--spacing) * 8) calc(var(--spacing) * 20)", width: "calc(var(--spacing) * 320)" },
  "sleep-1-photo": { width: "calc(var(--spacing) * 80)", height: "calc(var(--spacing) * 48)", overflow: "hidden" },
  "sleep-2-photo": { width: "calc(var(--spacing) * 80)", height: "calc(var(--spacing) * 48)", overflow: "hidden" },
  "sleep-3-photo": { width: "calc(var(--spacing) * 80)", height: "calc(var(--spacing) * 48)", overflow: "hidden" },
  "detail-body": { display: "grid", "grid-template-columns": "2fr 1fr", gap: "calc(var(--spacing) * 12)", padding: "calc(var(--spacing) * 8) calc(var(--spacing) * 20)", width: "calc(var(--spacing) * 320)", "align-items": "start" },
  "message-host": { display: "flex", "flex-direction": "column", gap: "calc(var(--spacing) * 6)", padding: "calc(var(--spacing) * 6) calc(var(--spacing) * 20)", width: "calc(var(--spacing) * 165)" },
  "inspiration-head": { display: "flex", "flex-direction": "column", gap: "calc(var(--spacing) * 4)", padding: "calc(var(--spacing) * 12) calc(var(--spacing) * 12) calc(var(--spacing) * 4)", width: "calc(var(--spacing) * 360)" },
  "inspiration-destinations": { display: "grid", "grid-template-columns": "1fr 1fr 1fr 1fr 1fr 1fr", gap: "calc(var(--spacing) * 4)", padding: "calc(var(--spacing) * 4) calc(var(--spacing) * 12) calc(var(--spacing) * 10)", width: "calc(var(--spacing) * 360)" },
  "site-footer": { display: "grid", "grid-template-columns": "1fr 1fr 1fr", gap: "calc(var(--spacing) * 6)", padding: "calc(var(--spacing) * 12) calc(var(--spacing) * 12) calc(var(--spacing) * 6)", width: "calc(var(--spacing) * 360)" },
  "footer-bar": { display: "flex", "justify-content": "space-between", padding: "calc(var(--spacing) * 6) calc(var(--spacing) * 12) calc(var(--spacing) * 10)", width: "calc(var(--spacing) * 360)" },
};

const booking = spec.pages.find((p) => p.name === "BookingConfirmation");
const body = booking.sections.find((s) => s.id === "confirmation-body");
const card = body.items.find((i) => i.id === "confirm-card");
if (card) {
  card.children = [
    img("confirm-thumb", "booking-thumb", "Glacier Pines Cabin thumbnail from Airbnb UI Kit"),
    img("confirm-aircover-mark", "aircover-mark", "AirCover mark from Airbnb UI Kit"),
    ...card.children.filter((c) => c.component !== "Skeleton" && !(c.id && String(c.id).includes("thumb")) && c.id !== "confirm-aircover-line"),
  ];
  // ensure dates
  let dates = card.children.find((c) => c.id === "confirm-dates");
  if (!dates) {
    card.children.splice(4, 0, text("confirm-dates", "body-sm", "2/6/2023 – 2/11/2023 · 1 guest"));
  } else {
    dates.children = ["2/6/2023 – 2/11/2023 · 1 guest"];
  }
}
const h1 = body.items.find((i) => i.id === "booking-h1");
if (h1) h1.children = ["Booking Confirmation"];
splitInspFooter(booking, "booking");
booking.layout = {
  root: { display: "flex", "flex-direction": "column", width: "calc(var(--spacing) * 360)", "max-width": "calc(var(--spacing) * 360)", "margin-inline": "auto" },
  header: { display: "flex", "align-items": "center", "justify-content": "space-between", padding: "calc(var(--spacing) * 4) calc(var(--spacing) * 20)", gap: "calc(var(--spacing) * 6)", "min-height": "calc(var(--spacing) * 20)" },
  "confirmation-body": { display: "grid", "grid-template-columns": "1fr 1fr", gap: "calc(var(--spacing) * 12)", padding: "calc(var(--spacing) * 10) calc(var(--spacing) * 20) calc(var(--spacing) * 14)", width: "calc(var(--spacing) * 320)", "align-items": "start" },
  "confirm-thumb": { width: "calc(var(--spacing) * 40)", height: "calc(var(--spacing) * 32)", overflow: "hidden" },
  "confirm-aircover-mark": { width: "calc(var(--spacing) * 20)", height: "calc(var(--spacing) * 4)" },
  "inspiration-head": { display: "flex", "flex-direction": "column", gap: "calc(var(--spacing) * 4)", padding: "calc(var(--spacing) * 12) calc(var(--spacing) * 12) calc(var(--spacing) * 4)", width: "calc(var(--spacing) * 360)" },
  "inspiration-destinations": { display: "grid", "grid-template-columns": "1fr 1fr 1fr 1fr 1fr 1fr", gap: "calc(var(--spacing) * 4)", padding: "calc(var(--spacing) * 4) calc(var(--spacing) * 12) calc(var(--spacing) * 10)", width: "calc(var(--spacing) * 360)" },
  "site-footer": { display: "grid", "grid-template-columns": "1fr 1fr 1fr", gap: "calc(var(--spacing) * 6)", padding: "calc(var(--spacing) * 12) calc(var(--spacing) * 12) calc(var(--spacing) * 6)", width: "calc(var(--spacing) * 360)" },
  "footer-bar": { display: "flex", "justify-content": "space-between", padding: "calc(var(--spacing) * 6) calc(var(--spacing) * 12) calc(var(--spacing) * 10)", width: "calc(var(--spacing) * 360)" },
};

// Drop Skeleton from catalog if unused
const used = new Set();
for (const page of spec.pages) {
  const walk = (it) => {
    if (it.component) used.add(it.component);
    for (const c of it.children || []) if (typeof c === "object") walk(c);
  };
  for (const s of page.sections) for (const it of s.items) walk(it);
}
if (!used.has("Skeleton")) delete spec.catalog.Skeleton;

const head = `---
kind: page
site: Airbnb
revision: 3
status: approved
source_ref: Figma fWnTnGkosG4zddkOdQ3KHM Home 359:2717 Listing 360:3233 Booking 360:3458 (read-only Dev Mode export into my-assets)
facts_complete: true
open_questions: 0
---

# Website assembly plan

Revision 3: Figma raw images exported into my-assets/images (heroes, 8 stay cards, sleep gallery, booking thumb, AirCover mark). Layout closer to Figma. Unicode-struck $500. Reserve primary Button. Figma file not edited.

| Topic | Evidence | Decision | Status |
|---|---|---|---|
| Images | Figma download_assets rawImages → my-assets/images | Use image slots from kit plan image API | closed |
| No payment | Brief | Summary only | closed |
| Reserve | Figma CTA | Button → /booking | closed |
| Follow Figma 100% within kit | CK | Honest gaps if blocked | closed |

`;

const block = "```page-spec\n" + JSON.stringify(spec, null, 2) + "\n```\n";
writeFileSync(planPath, head + block);
const { readPagePlan } = await import("./scripts/lib/page-plan.mjs");
const plan = readPagePlan(root, planPath);
console.log("OK", plan.metadata.revision, plan.digest.slice(0, 16));
console.log(plan.spec.pages.map((p) => p.sections.map((s) => s.id).join(",")));
