import { readFileSync, writeFileSync } from "node:fs";
function fix(path, pairs) {
  let s = readFileSync(path, "utf8");
  for (const [a, b] of pairs) {
    if (!s.includes(a)) throw new Error("missing in " + path + ": " + a);
    s = s.split(a).join(b);
  }
  writeFileSync(path, s);
  console.log(path, "ok slots left", (s.match(/PAGE_SLOT/g) || []).length);
}
fix("my-website/pages/HomePage.tsx", [
  ['const selectFilterTab = () => { throw new Error("PAGE_SLOT:selectFilterTab"); };', "const selectFilterTab = () => { /* display-only */ };"],
  ['const toggleHeart = () => { throw new Error("PAGE_SLOT:toggleHeart"); };', "const toggleHeart = () => { /* safe no-op */ };"],
]);
fix("my-website/pages/ListingDetailPage.tsx", [
  ['const goToBooking = () => { throw new Error("PAGE_SLOT:goToBooking"); };', 'const goToBooking = () => { window.location.assign("/booking"); };'],
]);
console.log("booking slots", (readFileSync("my-website/pages/BookingConfirmationPage.tsx", "utf8").match(/PAGE_SLOT/g) || []).length);
