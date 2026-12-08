import { readFileSync, writeFileSync } from "node:fs";

function patch(file) {
  let s = readFileSync(file, "utf8");
  if (!s.includes('figma-match.css')) {
    s = s.replace(
      /import "\.\/[A-Za-z]+Page\.css";/,
      (m) => m + '\nimport "./figma-match.css";'
    );
  }
  // Real strikethrough markup (CK option A)
  s = s.replace(
    /<Text key="price-struck"[^>]*>\{"[^"]*"\}<\/Text>/,
    '<span className="figma-strike" key="price-struck">$500</span>'
  );
  // Also catch unicode-struck variants
  s = s.replace(
    /\{"\$̶5̶0̶0̶"\}/g,
    '{"$500"}'
  );
  // If still Text with struck content, replace children
  s = s.replace(
    /(<Text key="price-struck"[^>]*>)\{"\$500"\}(<\/Text>)/,
    '<span className="figma-strike" key="price-struck">$500</span>'
  );
  writeFileSync(file, s);
  console.log("patched", file, "has figma-match", s.includes("figma-match.css"), "has figma-strike", s.includes("figma-strike"));
}

for (const f of [
  "my-website/pages/HomePage.tsx",
  "my-website/pages/ListingDetailPage.tsx",
  "my-website/pages/BookingConfirmationPage.tsx",
]) patch(f);
