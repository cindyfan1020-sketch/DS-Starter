---
kind: component
component: Dropdown
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/fWnTnGkosG4zddkOdQ3KHM/Airbnb-UI-Kit--Community-?node-id=238-3340
facts_complete: true
open_questions: 0
---

# Dropdown plan — revision 3 (UserMenu story)

Part name: Dropdown
Figma source: node 238:3340 (Drop down / Open, 243×254)
Read time: 2026-12-09 06:58 via prompt hook

## 1. Request

Add a new "UserMenu" story under Components/Dropdown in Storybook.
- Do NOT modify existing stories or component code.
- Use existing design tokens only. No hardcoded hex values.
- Figma MCP = source of truth.

## 2. Panel

| Property | Figma value | CSS |
|---|---|---|
| Width | 243px | 243px |
| Height | 254px | 254px |
| Border-radius | 16px | 16px |
| Background | Shade 01 (#FFF) | var(--color-bg) |
| Shadow | Elevation 01 | var(--shadow-lg) |
| Overflow | hidden (clip to radius) | overflow: hidden |

## 3. Items (text only, no icons)

| # | Label | Font-weight | Top (from Figma) | Token |
|---|---|---|---|---|
| 1 | Sign up | 600 (Semibold) | 24px | var(--color-text) |
| 2 | Log in | 400 (Regular) | 66px | var(--color-text) |
| — | DIVIDER | — | 107px | var(--color-border) |
| 3 | Host your home | 400 (Regular) | 131px | var(--color-text) |
| 4 | Host an experience | 400 (Regular) | 172px | var(--color-text) |
| 5 | Help | 400 (Regular) | 213px | var(--color-text) |

All items: font-family Inter, font-size 14px, line-height 100%, letter-spacing 0, left: 24px.

## 4. Divider

- Width: 243px (full panel width)
- Height: 1px
- Background: var(--color-border) (#DDDDDD = Neutral 03)
- Position: 107px from top

## 5. Hover state

Not present in MCP for this node. Assumed: background var(--color-neutral-01) on :hover.

## 6. Accessibility

- Container: role="menu"
- Items: role="menuitem"
- Divider: role="separator"
- Keyboard: ArrowUp/Down to move focus, Enter to select, Escape to close

## 7. Files to change

- `src/components/Dropdown/Dropdown.stories.tsx` — ADD UserMenu story only (no existing code modified)

## 8. Verification

- Story renders at 243×254px
- 5 text items + 1 divider in correct positions
- role="menu" / role="menuitem" / role="separator" present
- Keyboard navigation works
- pnpm typecheck passes
