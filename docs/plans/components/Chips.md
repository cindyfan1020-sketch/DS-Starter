---
kind: component
component: Chips
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/fWnTnGkosG4zddkOdQ3KHM/Airbnb-UI-Kit--Community-?node-id=234-2569
facts_complete: true
open_questions: 0
---

# Chips component plan

> AI separates confirmed facts, AI interpretations, and user decisions. No implementation files are changed before user approval.

Part name: Chips
Figma source: node 234:2569 in file fWnTnGkosG4zddkOdQ3KHM (Airbnb UI Kit — Community)
Base size: 44×29 (section node); individual chips ~59×40 (Chips) and ~44–68×29–31 (Map Chips)
Role: Pagination / price-label chips. Two visual variants — "Chips" (border-based, for page numbers) and "Map Chips" (shadow-based, for map price labels).
States: Default, Hover, Focus, Pressed, Selected (5 states per variant). Map Chips also has a "with icon" form (heart icon for favorited).

## 1. Request and rules

- Requested task: Create Chips component from Figma node 234:2569 (Airbnb UI Kit)
- Common rules read: docs/ai-component-workflow.md v1
- Spec read: docs/ai-design-system-spec.md v1.1
- Figma file/node/read time: fWnTnGkosG4zddkOdQ3KHM, node 234:2569, read 2026-12-08 via prompt hook (facts-fWnTnGkosG4zddkOdQ3KHM-234-2569.md)
- Target code/token versions: tokens.css (current), no existing Chips component

## 2. Component role and AI interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Part role | Figma section "Chips" with two rows: "Chips" (pagination numbers) and "Map Chips" (price labels) | Two visual variants of one component: border-based chips for pagination, shadow-based chips for map labels | Confirmed by user: "Pagination chips", "Both types" |
| Clickable area | Each chip is a pill-shaped button | Real `<button>` element with aria-current for selected state | Confirmed |
| Click/select action | Pagination: chip "1" looks selected in Figma | `isSelected` prop controls selected state; `onClick` callback for page change | Confirmed |
| Keyboard/focus | 5 states include Focus | `:focus-visible` ring on keyboard focus; Tab order includes all chips | Confirmed |
| Disabled | Not shown in Figma | Support native `disabled` prop (standard button behavior) | Confirmed |

## 3. Existing parts and change scope

- No existing Chips component in kit
- Related parts: Pagination (uses square buttons, not pills), Tag (pill shape with tones, not pagination)
- New component needed: src/components/Chips/Chips.tsx, Chips.css, Chips.stories.tsx
- No existing consumers to affect

## 4. Nested parts

The Figma section contains individual chip instances as visual examples inside a documentation frame. They are not references to other kit components — they are drawn directly inside this part.

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Map Chips (238:3297–3302) | Drawn inside Chips section | 6 state examples | Map Chips variant | none — drawn inside this part from Figma design | confirmed |
| Chips (238:3303–3307) | Drawn inside Chips section | 5 state examples | Chips variant | none — drawn inside this part from Figma design | confirmed |

- Confirmed absence of nested kit instances: The chip instances in the Figma section are visual examples within a documentation frame, not references to other kit components. User confirmed: "they are from Airbnb UI Kit, also It comes from the same place as the previously updated color" — meaning they share the same Figma file/color tokens, not that they are separate kit parts.

## 5. Figma states and sizes

| Figma node / combination | Read evidence | Event or persistent state | Applied area | Different from base | Icon | Code API/CSS link | Confirmed |
|---|---|---|---|---|---|---|---|
| Chips Default | image (1).png instance 1 | Default | Chips variant | — | No | CSS: border neutral-03, bg shade-01 | confirmed |
| Chips Hover | image (1).png instance 2,4 | :hover | Chips variant | border shade-02 | No | CSS: :hover border-color | confirmed |
| Chips Focus | image (1).png instance 3 | :focus-visible | Chips variant | border shade-02 + focus ring | No | CSS: :focus-visible outline | confirmed |
| Chips Pressed | image (1).png (same as hover visually) | :active | Chips variant | border shade-02 (same as hover) | No | CSS: :active | confirmed |
| Chips Selected | image (1).png instance 5 | isSelected prop | Chips variant | bg shade-02, text shade-01 | No | CSS: [aria-current] or .is-selected | confirmed |
| Map Chips Default | image.png instance 1 | Default | Map Chips variant | — | No | CSS: bg shade-01, shadow-sm | confirmed |
| Map Chips Hover | image.png instance 2 | :hover | Map Chips variant | shadow-md (stronger) | No | CSS: :hover shadow | confirmed |
| Map Chips Focus | image.png instance 5 | :focus-visible | Map Chips variant | bg neutral-02 | No | CSS: :focus-visible bg | confirmed |
| Map Chips Pressed | image.png instance 4 | :active | Map Chips variant | bg shade-02, text shade-01 | No | CSS: :active | confirmed |
| Map Chips Selected | image.png instance 3 | isSelected prop | Map Chips variant | bg shade-02, text shade-01 | No | CSS: [aria-current] or .is-selected | confirmed |
| Map Chips With Icon | image.png instance 6 | isSelected + icon | Map Chips variant | bg shade-01 + heart icon | Yes (heart) | CSS: icon slot | confirmed |

- Focus ring scope: The focus ring wraps the entire chip button (instance 3 in Chips row shows double-border ring effect)
- States not in Figma: Disabled (not shown; standard button disabled behavior assumed)
- No failed/truncated reads

## 6. Colors, alpha, and design token mapping

### Chips variant (border-based)

| Element / State | Figma source value | Primitive | Semantic / Role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Default border | Light grey border (~#DDDDDD) | --color-neutral-03 | --color-border | var(--color-border) | Yes | Matches existing border token |
| Default bg | White | --color-shade-01 | --color-bg | var(--color-bg) | Yes | |
| Default text | Dark (~#222222) | --color-shade-02 | --color-text | var(--color-text) | Yes | |
| Hover/Focus/Pressed border | Dark border (~#222222) | --color-shade-02 | --color-text | var(--color-text) | Yes | Reuse text color for border |
| Hover/Focus/Pressed bg | White | --color-shade-01 | --color-bg | var(--color-bg) | Yes | |
| Selected bg | Dark (~#222222) | --color-shade-02 | --color-text | var(--color-text) | Yes | Inverted: dark bg |
| Selected text | White | --color-shade-01 | --color-bg | var(--color-bg) | Yes | Inverted: white text |
| Focus ring | Outer ring (~#222222) | --color-shade-02 | --color-text | var(--color-text) | Yes | outline-color |

### Map Chips variant (shadow-based)

| Element / State | Figma source value | Primitive | Semantic / Role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Default bg | White | --color-shade-01 | --color-bg | var(--color-bg) | Yes | |
| Default shadow | Drop shadow (0,1,5) | --shadow-sm (proposed) | shadow | var(--shadow-sm) | Approximate | Figma spread=-363 is artifact; use existing shadow-sm |
| Default text | Dark (~#222222) | --color-shade-02 | --color-text | var(--color-text) | Yes | |
| Hover shadow | Stronger shadow | --shadow-md (proposed) | shadow | var(--shadow-md) | Approximate | Stronger elevation on hover |
| Focus bg | Light grey (~#EBEBEB) | --color-neutral-02 | --color-surface | var(--color-surface) | Yes | |
| Selected/Pressed bg | Dark (~#222222) | --color-shade-02 | --color-text | var(--color-text) | Yes | Inverted |
| Selected/Pressed text | White | --color-shade-01 | --color-bg | var(--color-bg) | Yes | Inverted |
| Heart icon | Red (~#F6475F) | --color-primary-01 | --color-warning | var(--color-warning) | Yes | Matches existing token |

- Component fill vs parent background: Chips have white or dark backgrounds; no transparency. Parent canvas is white.
- Same-value candidates: neutral-02 (#EBEBEB) and neutral-03 (#DDDDDD) are close; neutral-03 → border (default chip border), neutral-02 → surface (Map Chips focus bg). Roles differ by usage.
- New tokens: None needed. All colors map to existing tokens. Shadow mapping is approximate (shadow-sm for default Map Chips, shadow-md for hover).

## 7. Source icons and assets

| Asset / Figma node | Source file/vector | Size, color, stroke, rotation | States where present | States where absent | Confirmed |
|---|---|---|---|---|---|
| Heart icon (Map Chips with icon) | Figma instance 238:3302 | ~16×16, fill #F6475F (primary-01), no stroke | Map Chips "with icon" state | All other states | Confirmed from image |

- No SVG files needed; heart icon drawn inline as SVG in JSX.

## 8. Public API and behavior

| Prop / Event | Basis | Default / Allowed | Actual behavior | Keyboard / disabled | User confirmed |
|---|---|---|---|---|---|
| variant | Figma two rows | "chips" \| "map"; default: "chips" | Switches between border-based and shadow-based styling | — | Confirmed |
| size | Figma sizes vary | "sm" \| "md" \| "lg"; default: "md" | Controls chip dimensions | — | AI proposal |
| isSelected | Figma selected state | boolean; default: false | Applies selected styling (dark bg, white text); sets aria-current="true" | — | Confirmed |
| icon | Figma heart icon | ReactNode; default: undefined | Renders icon inside chip (e.g. heart SVG) | — | Confirmed |
| onClick | Pagination use | (event) => void | Called when chip is clicked | — | Confirmed |
| disabled | Standard button | boolean; default: false | Native disabled; no click, not in Tab order | Removed from Tab order | Confirmed |
| children | Text content | ReactNode (label text) | Chip label (e.g. "1", "$99") | — | Confirmed |
| aria-current | Selected state | "true" \| undefined | Set when isSelected=true for accessibility | — | Confirmed |

- Native `<button>` element with type="button"
- Keyboard: Tab navigates between chips; Enter/Space activates; focus-visible shows ring
- Disabled: native disabled attribute; greyed out, no interaction

## 9. Q&A and user decisions

| Question ID | Item and basis | Choices / Impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Chip role | Pagination / Filter / Map | "Pagination chips" | closed |
| Q-02 | Scope: both types or one | Both / Only Chips / Only Map Chips | "Both types" | closed |
| Q-03 | Nested parts origin | Drawn inside / Kit parts | "from Airbnb UI Kit, same place as colors" → drawn inside | closed |
| Q-04 | States | Default+Selected / +Hover / One look | "5 look: Default, Focus, Hover, Pressed, Select" | closed |
| Q-05 | Visual difference between Chips and Map Chips | Same look different size / Different bg-border / Describe | User provided images showing: Chips=border-based, Map Chips=shadow-based | closed |

## 10. Verification plan

| Check target | Expected from source | Method | Evidence |
|---|---|---|---|
| Default state + canvas bg | Chips: grey border, white bg. Map Chips: white bg, subtle shadow | Storybook render + computed style | |
| All 5 states × 2 variants | Hover: darker border / stronger shadow. Focus: ring / grey bg. Selected: dark bg, white text | Storybook play with pointer hover/focus + computed style | |
| Icon (heart) | Red heart visible in Map Chips with icon | DOM + screenshot | |
| Click behavior | onClick fires; isSelected toggles | Storybook play with fn() click assertion | |
| Disabled / Tab / Focus | Disabled chip not in Tab order; focus-visible shows ring | Storybook play with userEvent.tab | |
| Tokens | No primitive colors in CSS; only semantic tokens | pnpm ds:guard | |
| Typecheck + guard | No TS errors; G1-G16 pass | pnpm typecheck, pnpm ds:guard | |

Required commands: `pnpm ai:check Chips`, `pnpm ai:verify Chips`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- User decisions: Pagination chips, both variants, 5 states, border vs shadow distinction confirmed via images
- Approved revision: pending
- Conditions before implementation: User approval of this plan
