---
kind: component
component: Accordion
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/fWnTnGkosG4zddkOdQ3KHM/Airbnb-UI-Kit--Community-?node-id=208-3237&m=dev
facts_complete: true
open_questions: 0
scope_nodes: ['208:3236', '208:3235']
---

# Accordion plan

## Source

Figma node 208:3237 (Component Set), file fWnTnGkosG4zddkOdQ3KHM.
Two variants: State=Open (208:3236, 628×242), State=Closed (208:3235, 628×50).

## Q&A

- Q: Chevron behavior? → A: No rotation — stays DOWN (chosen in chat)
- Q: Size/align variants? → A: Remove variants, match Figma only (chosen in chat)
- Q: Divider color? → A: Use Neutral 04 (#D3D3D3) (chosen in chat)

## Design facts

### Layout
- Width: 628px (full width in context)
- Item gap: 24px (closed) / 32px (open, between items)
- Title row gap: 16px (between title text and chevron)
- Title top padding (open state): 24px
- Divider: 1px, #D3D3D3 (Neutral 04), full width, at bottom of each item

### Typography
- Title: 22px, Inter Regular (400), #222222 (--color-text)
- Content: 18px, Inter Regular (400), #717171 (--color-text-secondary), line-height 24px
- "Learn more" link: 18px, Inter Medium (510), #222222, underlined

### Icons
- Chevron: 16×16, stroke #222222, points DOWN (∨) in both states — no rotation

### Colors
- Title text: #222222 → --color-text
- Content text: #717171 → --color-text-secondary
- Divider: #D3D3D3 → --color-neutral-04 (primitive, no semantic role yet)
- Link text: #222222 → --color-text

### Behavior
- Click title → toggle open/closed
- Open: shows content below title
- Closed: content hidden
- Chevron always points down (no rotation)

## Changes from existing component

1. **Remove size/align variants** — single look matching Figma
2. **Title font**: 16px → 22px, weight 500 → 400
3. **Content font**: 14px → 18px, line-height 1.5 → 24px
4. **Divider color**: var(--color-border) #DDDDDD → #D3D3D3 (Neutral 04)
5. **Chevron**: remove rotation on expand, always points down
6. **Item gap**: add 24px/32px gap between items
7. **Title top padding**: add 24px when open
