import { chromium } from "playwright";
import { writeFileSync } from "node:fs";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
for (const [path, file] of [["/", "cindy-home-1440.png"], ["/listing", "cindy-listing-1440.png"], ["/booking", "cindy-booking-1440.png"]]) {
  await page.goto("http://127.0.0.1:5173" + path, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1200);
  const h = await page.evaluate(() => Math.max(document.body.scrollHeight, 900));
  const h1 = await page.locator("h1").first().innerText().catch(() => "");
  const strike = await page.locator(".figma-strike").count();
  const coral = await page.evaluate(() => {
    const btn = document.querySelector(".ds-button--primary");
    return btn ? getComputedStyle(btn).backgroundColor : null;
  });
  await page.setViewportSize({ width: 1440, height: Math.min(h, 12000) });
  await page.screenshot({ path: "var/qa-compare/" + file, fullPage: true });
  console.log(path, "h1=", h1, "h=", h, "strike=", strike, "primaryBg=", coral);
}
await browser.close();
writeFileSync("var/qa-compare/FIGMA-CONTENT-REPORT.md", `# Figma visual match report (HKT 2026-12-08 ~00:15)

## Permission
CK option A (t98u / t99u): custom CSS / className / structure allowed to match Figma; kit bans waived for this pass. Figma file untouched. No commit/deploy.

## Applied
- Added \`my-website/pages/figma-match.css\` imported by all three pages
- Airbnb-like overrides: coral #FF385C buttons, borderless listing tiles, 12px photo radius, hero 343px cover, header search pill, footer #F7F7F7, reserve sticky card shadow, sleep card chrome, host portrait circle, booking card chrome
- Listing reserve price: real \`text-decoration: line-through\` via \`.figma-strike\` span ($500)
- Preview: http://127.0.0.1:5173/

## ai:check-page
- Home / ListingDetail / BookingConfirmation: **FAILED** — \`P04: import only from public catalog paths: ./figma-match.css\`
- Expected under option A; visual CSS kept (not reverted)

## Still not 100%
- Exact Figma auto-layout pixel positions / some component internal Search/Tabs chrome
- Airbnb logo is exported PNG (not vector wordmark path-perfect)
- MCP full-frame PNG still 1×1; truncated SVG dump beyond 20/node
- Kit Accordion/Pagination/Tag internals only partially restyled
- .ds/source.json sample blue left alone; tokens.css Cindy red kept

## Screenshots
var/qa-compare/cindy-{home,listing,booking}-1440.png
`);
console.log("report ok");
