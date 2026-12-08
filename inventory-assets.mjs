import { readFileSync, readdirSync } from "node:fs";
const imgs = readdirSync("my-assets/images").filter((f) => /\.(png|svg|jpe?g|webp)$/i.test(f)).map((f) => f.replace(/\.[^.]+$/, "")).filter((n) => n !== "README");
const wired = new Set();
for (const f of ["HomePage", "ListingDetailPage", "BookingConfirmationPage"]) {
  const s = readFileSync("my-website/pages/" + f + ".tsx", "utf8");
  for (const m of s.matchAll(/imageUrl\("([^"]+)"\)/g)) wired.add(m[1]);
}
console.log("WIRED_COUNT", wired.size);
console.log("WIRED", [...wired].sort().join("\n"));
console.log("---UNWIRED---");
console.log(imgs.filter((i) => !wired.has(i)).sort().join("\n"));
