---
kind: component
component: MainNavigation
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/fWnTnGkosG4zddkOdQ3KHM/Airbnb-UI-Kit--Community-?node-id=239-2831
facts_complete: true
open_questions: 0
---

# MainNavigation story plan

Part name: MainNavigation (story only — no new component)
Figma source: node 239:2831 (Top Bar, 1440×81)
Read time: 2026-12-09 via prompt hook

## 1. Request

Add a new "MainNavigation" story under Components/Navigation in Storybook.
- Do NOT modify existing stories or component code.
- Use existing design tokens only.
- Build everything inline (search pill, logo, right actions) — no new components.
- Figma MCP = source of truth.

## 2. Bar

| Property | Figma value | CSS |
|---|---|---|
| Width | 1440px | width: 100%; max-width: 1440px |
| Height | 81px | 81px |
| Border | 1px solid #DDDDDD | 1px solid var(--color-border) |
| Background | #FFFFFF | var(--color-bg) |
| Border-radius | 0 | 0 |
| Layout | 3 zones: logo (left), search pill (center), right actions (right) | flex, align-items: center |

## 3. Zone 1: Logo (left)

| Property | Figma value |
|---|---|
| Left offset | 79px |
| Top offset | 20px |
| Size | 102×32px |
| Asset | Airbnb logo PNG (from Figma MCP: imgLogo) |

## 4. Zone 2: Search pill (center)

| Property | Figma value | CSS |
|---|---|---|
| Position | left: 543px, top: 16px | Centered in 1440px bar |
| Padding | 8px 8px 8px 28px | |
| Border-radius | 500px | 500px |
| Border | 1px solid #EBEBEB | 1px solid var(--color-neutral-02) |
| Background | #FFFFFF | var(--color-bg) |
| Shadow | 0px 4px 2px rgba(0,0,0,0.04) | MCP value (user spec said 4px blur — MCP says 2px) |
| Inner gap | 16px (between text + dividers) | |
| Outer gap | 24px (between content group and search btn) | |

### Text segments

| Label | Font | Weight | Color | Token |
|---|---|---|---|---|
| Anywhere | 13px Inter | 600 | #222222 | var(--color-text) |
| Any week | 13px Inter | 600 | #222222 | var(--color-text) |
| Add guests | 13px Inter | 400 | #5E5E5E | var(--color-neutral-08) |

### Dividers

- 2 vertical lines, 24px tall, 1px wide
- Color: #DDDDDD = var(--color-border)
- Between "Anywhere"↔"Any week" and "Any week"↔"Add guests"

### Search button

- 32×32 circle, Primary 02 (#FF385C) background
- White magnifier icon (Figma asset imgGroup2)

## 5. Zone 3: Right actions (right)

| Property | Figma value |
|---|---|
| Position | left: 1110px, top: 20px |
| Size | 249×38px |
| Layout | "Become a Host" + Globe + User pill, left to right |

### "Become a Host"

| Property | Value |
|---|---|
| Font | 14px Inter, weight 600 |
| Color | var(--color-text) (#222222) |

### Globe icon

| Property | Value |
|---|---|
| Size | 16×16px |
| Color | var(--color-text) (#222222) |
| Asset | Figma SVG (imgEllipse11 + imgEllipse12 + imgLine8) |

### User pill

| Property | Value |
|---|---|
| Size | 81×38px |
| Border-radius | 29px |
| Border | 1px solid var(--color-neutral-02) (#EBEBEB) |
| Background | var(--color-bg) |
| Hamburger | 14×8px, var(--color-text) |
| Avatar | 30×30px (Figma masked image) |
| Notification dot | 10×10px, var(--color-primary) (#FF385C) |

## 6. Colors and token mapping

| Element | Figma value | Token | Notes |
|---|---|---|---|
| Bar border | #DDDDDD | var(--color-border) | ✓ existing |
| Search pill border | #EBEBEB | var(--color-neutral-02) | Primitive direct ref (semantic --color-border-light pending) |
| User pill border | #EBEBEB | var(--color-neutral-02) | Same |
| Dark text | #222222 | var(--color-text) | ✓ existing |
| "Add guests" text | #5E5E5E | var(--color-neutral-08) | Primitive direct ref (per user decision) |
| Search btn bg | #FF385C | var(--color-primary) | ✓ existing |
| Notification dot | #FF385C | var(--color-primary) | ✓ existing |
| Bar bg / pill bg | #FFFFFF | var(--color-bg) | ✓ existing |
| Divider lines | #DDDDDD | var(--color-border) | ✓ existing |

## 7. Hover states

Not in MCP for this node. Assumed: `var(--color-neutral-01)` as hover background for interactive elements.

## 8. Assets

| Asset | Type | Source | Target location |
|---|---|---|---|
| Airbnb logo | PNG | Figma MCP imgLogo | my-assets/images/airbnb-logo.png |
| Search button (Group 2) | SVG | Figma MCP imgGroup2 | Inline in story |
| Globe (Frame 17) | SVG | Figma MCP imgFrame17 | Inline in story |
| Hamburger (Frame 17) | SVG | Figma MCP imgFrame17 | Inline in story |
| Avatar (Group 3) | SVG | Figma MCP imgGroup3 | Inline in story |
| Notification dot (Ellipse 8) | SVG | Figma MCP imgEllipse8 | Inline in story |
| Dividers (Line 1, Line 2) | SVG | Figma MCP | Inline (simple 1px lines) |

## 9. Interaction

- User pill click → toggle UserMenu dropdown (existing story component) below pill
- Search pill clickable
- "Become a Host", globe, user pill have hover/focus states

## 10. Accessibility

- Bar: `<nav>` with aria-label
- Search pill: role="button" or `<button>`
- "Become a Host": `<a>` or `<button>`
- Globe: `<button>` with aria-label
- User pill: `<button>` with aria-label, aria-expanded for menu

## 11. Files to create

- `src/components/Navigation/Navigation.stories.tsx` — new story file
- `my-assets/images/airbnb-logo.png` — downloaded from Figma

## 12. Verification

- Story renders at 1440×81px
- All 3 zones visible with correct content
- Token references correct (no hardcoded hex)
- pnpm typecheck passes
