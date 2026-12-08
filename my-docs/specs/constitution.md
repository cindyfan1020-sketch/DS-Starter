# Constitution

## Project

- Name: Airbnb clone
- In one sentence: An Airbnb-style site for browsing stay listings, viewing details and confirming bookings

## Audience

- Main users: Guests browsing stays
- What they want to do: Browse stays, filter by category, explore destinations, view listing details, confirm bookings

## Principles

1. Browse-first layout — the listing gallery is the main focus (from: page-1-home.md)
2. Display-only controls — most buttons and inputs show but don't act (from: page-1-home.md)
3. Figma-driven design — layout, spacing and colors follow the Figma file (from: page-1-home.md)
4. Desktop-only (1440px) — no responsive or mobile layout planned (from: page-1-home.md)
5. Three-page flow — Home → Listing Detail → Booking Confirmation, linked by card clicks and the Reserve button (from: page-2-listing.md, page-3-booking.md)
6. No payment form — the Booking Confirmation page shows a summary only; no pay action (from: page-3-booking.md)

## Voice and tone

- Friendly, clear, concise

## Look and feel

- Figma file: https://www.figma.com/design/fWnTnGkosG4zddkOdQ3KHM/Airbnb-UI-Kit--Community-?node-id=359-2717
- Mood words: Clean, minimal, warm
- Notes from the documents: Font is Inter (Regular / Medium / Semi Bold). Colours and fonts come from the Figma file through the kit's tokens.

## Out of scope

- Payment forms (no credit-card fields, no pay-now action, no Klarna, no "Choose when to pay")
- User login and sign up
- Confirm and pay button or checkout flow

## Kit rules

These come from the starter kit. Don't change them.

- Build pages from the kit's parts: unchanged starter parts, or parts you changed and checked with `pnpm ds:review`.
- Use only design tokens from Figma. No made-up colors, sizes or fonts.
- Never invent facts. If something is missing, ask.
