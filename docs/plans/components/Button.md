---
kind: component
component: Button
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/fWnTnGkosG4zddkOdQ3KHM/Airbnb-UI-Kit--Community-?node-id=232-1522&m=dev
facts_complete: true
open_questions: 0
scope_nodes: ['232:1522']
---

# Button plan

## Source

Figma node 232:1522 (Buttons showcase), file fWnTnGkosG4zddkOdQ3KHM.
Contains Primary, Secondary, Tertiary button variants and Links.
States: Default, Hover, Pressed, Focus, Loading, Disabled.
Sizes: Full-width, Small.

## Q&A

- Q: Button mapping? → A: Yes, that mapping (Primary/Secondary/Tertiary → Button variant, Links → separate) (chosen in chat)

## Design facts

### Primary Button
- Background: Gradient from #D33753 to #C72D65 (radial gradient, Gradient 02)
- Text: White (#FFFFFF), Inter 16px Semibold (600)
- Padding: 14px vertical, horizontal auto (full-width) or ~16px (small)
- Border radius: 8px
- Height: 47px (full-width), 48px (small)

### Secondary Button
- Background: Solid #222222 (--color-shade-02)
- Text: White (#FFFFFF), Inter 16px Semibold (600)
- Padding: 14px vertical
- Border radius: 8px
- Height: 47px (full-width), 48px (small)

### Tertiary Button
- Background: Transparent
- Border: 1px solid #222222 (--color-shade-02)
- Text: #222222 (--color-text), Inter 16px Semibold (600)
- Padding: 14px vertical
- Border radius: 8px
- Height: 47px (full-width), 48px (small)

### Links
- No button chrome (no background, border, or padding)
- Text: #222222 (--color-text), Inter 14px Semibold (600)
- Optional chevron right icon (16×16)
- Underline on hover

### Common
- Font: Inter (Figma shows SF Pro but student uses Inter)
- Font weight: 600 (Semibold) — Figma uses 590, closest is 600
- Line height: 100% (tight)
- Border radius: 8px for all buttons

## Changes from existing component

1. **Primary variant**: Solid color → Gradient background (#D33753 → #C72D65)
2. **Secondary variant**: Light background + border → Solid #222222 background, white text
3. **Tertiary variant**: No border → 1px solid #222222 border
4. **Font weight**: 500 (Medium) → 600 (Semibold)
5. **Padding**: 8px vertical → 14px vertical
6. **Add Link component**: Separate component for link style (14px, optional icon)
7. **Remove "outline" variant**: Not in Figma

## Nested parts

| Figma instance | Kit component | Props |
|---|---|---|
| Primary Buttons | Button | variant="primary" |
| Secondary Buttons | Button | variant="secondary" |
| Tertiary Buttons | Button | variant="tertiary" |
| Links | Link (new) | — |
