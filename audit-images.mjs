import { readFileSync } from "node:fs";
for (const f of ["HomePage", "ListingDetailPage", "BookingConfirmationPage"]) {
  const s = readFileSync("my-website/pages/" + f + ".tsx", "utf8");
  const imgs = [...s.matchAll(/imageUrl\("([^"]+)"\)/g)].map((m) => m[1]);
  console.log(f, imgs.join(", "));
}
