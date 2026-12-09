---
kind: component
component: Card
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/fWnTnGkosG4zddkOdQ3KHM/Airbnb-UI-Kit--Community-?node-id=238-2378&m=dev
facts_complete: true
open_questions: 0
scope_nodes: ['238:2494', '238:2379', '238:2383', '238:2420', '238:2461', '238:2517']
---

# Card plan

## Source

Figma node 238:2378 (Card component set), file fWnTnGkosG4zddkOdQ3KHM.
6 variants: Default Card (303×387), Sleep Card (319×268), Reservation Card (373×532), Reservation Confirmation Card (477×509), Discount Card (324×429), Map Card (327×289).
This plan covers all 6 variants.

## Design facts — Default Card

### Layout
- Total size: 303×387
- Image area: 303×287, rounded 12px, background #B0B0B0 (Neutral 06 — placeholder for actual photo)
- Heart icon: 24×24, top-right at (263, 16)
- Content area: starts at y=303, 12px gap between image and content
- Photo dots (ellipses): 49×6, centered below image at y=273

### Typography
- Title: Inter 14px Semibold (600), #222222 (--color-text)
- Subtitle: Inter 14px Regular (400), #5E5E5E (Neutral 08)
- Dates: Inter 14px Regular (400), #5E5E5E (Neutral 08)
- Price: Inter 14px Semibold (600), #222222
- "night" label: Inter 14px Regular (400), #222222
- Rating: Inter 14px Regular (400), #222222

### Icons
- Heart: 24×24, white stroke with semi-transparent fill
- Star: 16×16, filled star icon
- Photo dots: 49×6, ellipsis indicator

### Structure
```
Card (303×387)
├── Image (303×287, rounded 12px)
├── Heart icon (24×24, top-right)
├── Photo dots (49×6, centered)
├── Location/Dates
│   ├── Title (Semibold)
│   ├── Subtitle (Regular)
│   └── Dates (Regular)
├── Price row
│   ├── Price (Semibold) + "night" (Regular)
│   └── Star icon + Rating
```

## Props

```tsx
interface CardProps {
  image?: string;        // Photo URL
  title: string;         // e.g. "Groveland, California"
  subtitle?: string;     // e.g. "Yosemite National Park"
  dates?: string;        // e.g. "Oct 23 - 28"
  price: string;         // e.g. "$289"
  priceUnit?: string;    // e.g. "night"
  rating?: string;       // e.g. "4.91"
  onFavorite?: () => void; // Heart click callback
  favorite?: boolean;    // Heart state
}
```

## Changes from existing component

1. **Replace** basic container with structured card variants
2. **Add** 6 card types: Default, Sleep, Reservation, Reservation Confirmation, Discount, Map
3. **Each variant** has its own layout, content, and styling per Figma
4. **Add** focus outline matching Figma
