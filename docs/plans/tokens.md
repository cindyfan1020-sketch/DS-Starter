---
kind: tokens
revision: 2
status: approved
source_url: https://www.figma.com/design/fWnTnGkosG4zddkOdQ3KHM/Airbnb-UI-Kit--Community-?node-id=245-3518&m=dev
palette_hash: 4863927524284c421aa916a6a28a43efe385835ca23818acb3ed0831cbaf3ac9
content_hash: 90d8a945652f6b0d4be232b831b521ea82bb18fd20fd4ac74822f4ff0ee2730e
open_questions: 0
---
# Color role plan

Student Figma file: fWnTnGkosG4zddkOdQ3KHM (Airbnb UI Kit — Community)
Imported node: 245:3518
Imported at: 2026-12-08

Typography: keep starter defaults (no change requested).

<!-- token-mappings:start -->
| Role | Student primitive | Imported Figma node | Raw value | Reason |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | "Shade 01" — white, page background |
| surface | neutral-01 | 245:3518 | #F7F7F7 | "Neutral 01" — lightest neutral, card/section surface |
| surface-raised | shade-01 | 245:3518 | #FFFFFF | "Shade 01" — white, elevated cards (same as bg for this kit) |
| border | neutral-03 | 245:3518 | #DDDDDD | "Neutral 03" — default divider/border |
| border-strong | neutral-05 | 245:3518 | #C2C2C2 | "Neutral 05" — stronger emphasis border |
| text | shade-02 | 245:3518 | #222222 | "Shade 02" — near-black, primary text |
| text-secondary | neutral-07 | 245:3518 | #717171 | "Neutral 07" — mid-gray, secondary text |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | "Neutral 05" — light gray, disabled text |
| primary | primary-02 | 245:3518 | #FF385C | "Primary 02" — Airbnb rashi red, main CTA |
| primary-hover | accent-02 | 245:3518 | #D03660 | "Accent 02" — darker red-pink, hover state |
| primary-active | primary-01 | 245:3518 | #F6475F | "Primary 01" — pressed/active state |
| on-primary | shade-01 | 245:3518 | #FFFFFF | "Shade 01" — white text on primary buttons |
| danger | error-02 | 245:3518 | #C13515 | "Error 02" — red, danger/destructive |
| success | discounts | 245:3518 | #008A05 | "Discounts" — green, success/positive |
| warning | primary-01 | 245:3518 | #F6475F | "Primary 01" — closest warm tone (no amber in palette) |
| info | link | 245:3518 | #004CC4 | "Link" — blue, informational |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 14.85:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.56:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 1.78:1 | disabled (exempt) |
| text-disabled | surface | 1.66:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.78:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 4.80:1 | pass |
| on-primary | primary-active | 3.51:1 | warning |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.18:1 | pass |
| warning | bg | 3.51:1 | warning |
| warning | surface | 3.28:1 | warning |
| success | bg | 4.53:1 | pass |
| success | surface | 4.23:1 | warning |
| info | bg | 7.42:1 | pass |
| info | surface | 6.92:1 | pass |
<!-- token-contrast:end -->

## Student review

- Q: Use these color roles for your design system? → A: Use these roles (Recommended) (chosen in chat)
