import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on("pageerror", (e) => console.log("PAGEERROR", e.message));
page.on("console", (m) => { if (m.type()==="error") console.log("CONSOLE", m.text()); });
await page.goto("http://127.0.0.1:5173/booking", { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(1500);
const info = await page.evaluate(() => ({
  h1: document.querySelector("h1")?.textContent,
  imgs: [...document.images].map(i => ({src: i.currentSrc?.slice(-40), w: i.naturalWidth, h: i.naturalHeight, complete: i.complete})),
  textSample: document.body.innerText.slice(0, 300),
  scrollH: document.body.scrollHeight,
}));
console.log(JSON.stringify(info, null, 2));
const h = Math.max(info.scrollH, 900);
await page.setViewportSize({ width: 1440, height: Math.min(h, 9000) });
await page.screenshot({ path: "var/qa-compare/cindy-booking-1440.png", fullPage: true });
console.log("saved booking", h);
await browser.close();
