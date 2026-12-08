# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

<!--
This file follows the "one file per page" way. It covers the Listing Detail page only.
Every answer in parts 1, 2, 3 and 5 was read from Cindy's live Figma frame "Listing Detail — Glacier Pines Cabin" (node 360:3233, 1440 x 2710) in fileKey fWnTnGkosG4zddkOdQ3KHM (Airbnb UI Kit — Community?).
Part 4 is not fully in Figma. Figma shows what a thing looks like, not what it does, so every line in part 4 is a choice to check. Reserve → /booking is kept because Assignment 2 links the three pages (Listing Detail → Booking Confirmation). Other controls that are not verified are marked display-only or [NEEDS CLARIFICATION].
Kit demo copy is described as drawn on this Listing Detail frame (Glacier Pines Cabin; reserve card shows struck $500 and $440 night together with 500 x 5 nights math). Do not rename stays or “fix” prices to match another page or to make the math consistent.
Only rearrange existing Airbnb UI Kit components. Do not invent new components. Do not add a payment form.
Draft for CK review — not approved. Do not treat this as an approved plan.
-->

## 1. What pages are you building?

- Listing Detail
  - Address: /listing
  - Tab title: Listing Detail
  - For: showing one stay with its sleep-area photos, highlights, AirCover info, reviews and price

## 2. Do you have a Figma link for each page?

- Listing Detail: https://www.figma.com/design/fWnTnGkosG4zddkOdQ3KHM/Airbnb-UI-Kit--Community-?node-id=360-3233

## 3. What sections does each page have?

**Listing Detail**

1. Header: Airbnb logo on the left. In the middle a compact search pill with "Anywhere", "Any week", "Add guests" and a round search button. On the right: link "Become a Host", a globe icon button, a menu button with a profile picture (red notification dot on the avatar). Profile menu is closed on this frame.
2. Hero image: full-width photo band under the header (about 1440 x 343), kit image of a snowy cabin with hot tub at night.
3. Photo gallery / sleep areas: 3 sleep cards in one row (about 1280 wide, 268 tall; gap 24px). As drawn:
   - Bedroom 1 · 1 queen bed
   - Bedroom 2 · 1 single bed
   - Living room · 1 living room
   Each card: photo (kit image fill), room name, bed / room text.
4. Detail body (two columns, about 1280 wide, gap about 48px):
   - Main column (left, about 820px):
     - Property highlight callout: "This is a rare find. Glacier Pines Cabin on Airbnb is usually fully booked." with a diamond icon
     - Row of 3 smaller sleep / amenity cards: Bedroom 1 · 1 queen bed; Bedroom 2 · 1 single bed; Bedroom 3 · 1 living room
     - Accordion "What is AirCover?" closed (header only on this frame)
     - Link "Show more" with a small arrow
     - Reviews: review scale (6 categories with bars and scores) next to one guest review; a reviews tooltip is visible on the frame ("Get to know Jane better through reviews. Reviews can only be left by past guests or hosts.")
   - Reservation card (right, about 373 x 532), named toward Booking Confirmation: struck "$500", price "$440" "night", rating "4.66", "110 reviews", boxes "CHECK-IN" "2/6/2023", "CHECKOUT" "2/11/2023", "GUESTS" "1 guest", button "Reserve", small text "You won’t be charged yet", 4 price lines, "Total before taxes" "$2,400"
5. Message the host: textarea block under the detail body with label "Message the host" and placeholder "Optional placeholder text"
6. Footer area: "Inspiration for future getaways" (tabs + destination grid + "Show more"), then three link columns Support / Hosting / Airbnb, then bottom bar "© 2026 Airbnb, Inc.", "Privacy", "Terms", "Your Privacy Choices", "English (US)", "₩" / "KRW", and social icons

**Things the pages show** (stays, menu items, products…)

Sleep cards in the top gallery (as drawn):

- Bedroom 1 · 1 queen bed · picture kit image (card 360:3238)
- Bedroom 2 · 1 single bed · picture kit image (card 360:3239)
- Living room · 1 living room · picture kit image (card 360:3240)

Smaller sleep / amenity row in the main column (as drawn):

- Bedroom 1 · 1 queen bed
- Bedroom 2 · 1 single bed
- Bedroom 3 · 1 living room

Property highlight:

- This is a rare find. Glacier Pines Cabin on Airbnb is usually fully booked. · diamond icon

AirCover (closed accordion on this frame):

- Header only: What is AirCover?

Review scale (each category shows score 4.8 on the frame):

- Cleanliness · 4.8
- Accuracy · 4.8
- Communication · 4.8
- Location · 4.8
- Check-in · 4.8
- Value · 4.8

Guest review:

- Hanna · January 2023 · We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee. · picture kit avatar (as drawn)
- Tooltip text on frame: Get to know Jane better through reviews. Reviews can only be left by past guests or hosts.

Reservation card (leave kit juxtaposition as drawn; do not reconcile prices):

- $500 (struck) · $440 night · 4.66 · 110 reviews
- CHECK-IN 2/6/2023 · CHECKOUT 2/11/2023 · GUESTS 1 guest
- Reserve · You won’t be charged yet
- Price lines:
  - 500 x 5 nights · $2,500
  - Long stay discount · -$300
  - Cleaning fee · $200
  - Service fee · $0
  - Total before taxes · $2,400

Message the host:

- Message the host
- Optional placeholder text

Header compact search pill:

- Anywhere · Any week · Add guests

Footer (same pattern as Home; sample labels as drawn):

- Inspiration for future getaways · Popular · Arts & culture · Beach · Mountains · Outdoors · Things to do · Travel tips & inspiration · Airbnb-friendly apartments · Show more
- Support / Hosting / Airbnb column links as on the frame
- © 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices · English (US) · ₩ KRW · social icons

Photos / icons:

- Hero band · picture kit image (node 372:4543)
- Sleep-area photos · picture kit images on each gallery card
- Reservation / amenity / review / header / footer icons · kit assets (export into `my-assets` later if the build needs them)

## 4. What does each section do?

**Listing Detail**

- Header, logo: goes to /
- Header, search pill: nothing, just shows it
- Header, "Become a Host" link, globe button, menu button: nothing, just shows them
- Hero image: nothing, just shows it
- Sleep gallery cards / pictures: nothing, just shows them
- Property highlight callout: nothing, just shows it
- Smaller sleep / amenity cards: nothing, just shows them
- AirCover accordion (closed): nothing, just shows it
- "Show more" link in the main column: nothing, just shows it
- Reviews scale, guest review, and reviews tooltip: nothing, just shows them
- Reservation card, "CHECK-IN", "CHECKOUT" and "GUESTS" boxes: nothing, just shows them
- Reservation card, "Reserve" button: goes to /booking
- Reservation card, price lines: nothing, just shows them
- Message the host textarea: nothing, just shows it (demo only; nothing is really sent)
- Footer Inspiration / Support / Hosting / Airbnb / bottom bar: nothing, just shows them

> **Rule for the AI:** If the Figma design shows something people can use (a button, link, icon, input box, tab, toggle…) and this part doesn't say what it does, **don't guess.** Write it as a question (`[NEEDS CLARIFICATION]`) and ask me with choices before building it. "Leave it out for now" is a fine choice.

## 5. Do you have design rules?

- Left and right page margin: 80px for Content / Listing detail (paddingLeft / paddingRight = 80)
- Space between sections: Content paddingTop 32px; Content itemSpacing 32px between the sleep gallery and the detail body; Content paddingBottom 48px; main column itemSpacing about 24px
- Space between cards (gap): 24px between sleep gallery cards; about 48px between the main column and the reservation card (Detail body itemSpacing 48)
- Widest content: 1280px for the sleep gallery and detail body (main column about 820px, reservation card 373px). The page frame is 1440px wide; live frame height is 2710px
- Cards in one row: 3 sleep cards in the gallery. This page is designed for a computer only (1440px)
- Other rules:
  - The sleep gallery is about 268px tall; each sleep card is about 319px wide
  - Hero image band is about 1440 x 343
  - The reservation card is 373px wide and 532px tall, with rounded corners and a soft shadow (follow the Figma / kit)
  - Message the host block is about 661 x 172
  - Footer area under the content is about 1440 x 1100
  - Type on this frame uses Inter (Regular / Medium / Semi Bold as drawn)
  - Colours and fonts always come from my Figma file through the kit's tokens

> **Rule for the AI:** For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.
