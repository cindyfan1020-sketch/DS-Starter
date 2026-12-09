---
kind: component
component: Link
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/fWnTnGkosG4zddkOdQ3KHM/Airbnb-UI-Kit--Community-?node-id=232-1522&m=dev
facts_complete: true
open_questions: 0
scope_nodes: ['232:1522']
---

# Link plan

## Source

Figma node 232:1522 (Buttons showcase), Links section.
Text links with optional chevron-right icon.

## Design facts

- Text: Inter 14px Semibold (600), color #222222 (--color-text)
- Optional 16×16 chevron-right icon
- Underline on hover
- No button chrome (no background, border, or padding)

## Changes

- Create new Link component
- Separate from Button (no button semantics)
- Uses <a> element for proper link semantics
