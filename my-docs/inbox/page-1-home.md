# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

<!--
This file follows the "one file per page" way. It covers the Home page only.
Every answer in parts 1, 2, 3 and 5 was read from Cindy's live Figma frame "Home — Listing gallery" (node 359:2717, 1440 x 2714) in fileKey fWnTnGkosG4zddkOdQ3KHM (Airbnb UI Kit — Community?).
Part 4 is not fully in Figma. Figma shows what a thing looks like, not what it does, so every line in part 4 is a choice to check. Stay-card → /listing is kept because Assignment 2 links the three pages (Home gallery card → Listing Detail). Other controls that are not verified are marked display-only or [NEEDS CLARIFICATION].
Kit demo copy is described as drawn on this Home frame (mixed Glacier Pines / Groveland / Private room in San Francisco). Do not rename stays or change prices to match another page.
Only rearrange existing Airbnb UI Kit components. Do not invent new components. Do not add a payment form.
Draft for CK review — not approved. Do not treat this as an approved plan.
-->

## 1. What pages are you building?

- Home
  - Address: /
  - Tab title: Home
  - For: showing a listing gallery where guests browse places to stay

## 2. Do you have a Figma link for each page?

- Home: https://www.figma.com/design/fWnTnGkosG4zddkOdQ3KHM/Airbnb-UI-Kit--Community-?node-id=359-2717

## 3. What sections does each page have?

**Home**

1. Header: Airbnb logo on the left. In the middle a compact search pill with "Anywhere", "Any week", "Add guests" and a round search button. On the right: link "Become a Host", a globe icon button, a menu button with a profile picture (red notification dot on the avatar). Profile menu is closed on this frame (no open Sign up / Log in dropdown).
2. Hero image: full-width photo band under the header (about 1440 x 343), kit image of a large building by water at dusk.
3. Expanded search (Navigation, Type= Expanded Stays Navigation): centered over the lower hero / above the gallery (about x=345, y=473, 743 x 64). Fields: "Where" / "Search destinations", "Check-in" / "Add dates", "Check-out" / "Add dates", "Who" / "Add guests", plus a round pink/red search button.
4. Filters: on the left, category tabs "Stays" (selected) and "Dome" (with a small dome icon). In the middle, 4 property-type icons with no text labels (house, Apartment, Guesthouse, Hotel). On the right, a pill with "Choose dates" and "I'm flexible".
5. Listing grid: 8 stay cards in 2 rows of 4. Each card: photo (kit image fill), heart icon, photo dots, title, subtitle, dates, price, rating.
6. Pagination: chips "1" "2" "3" "4" "5" "6" and an ellipses control (chip "1" looks selected).
7. Inspiration for future getaways: heading "Inspiration for future getaways"; category tabs including "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments"; a grid of destination / rental-type pairs; link "Show more".
8. Footer: three link columns — Support, Hosting, Airbnb — then a bottom bar with "© 2026 Airbnb, Inc.", "Privacy", "Terms", "Your Privacy Choices", "English (US)", "₩" / "KRW", and social icons.

**Things the pages show** (stays, menu items, products…)

Stay cards (as drawn on this frame, left to right, top row then bottom row):

- Glacier Pines Cabin · Entire cabin · Feb 6 - 11 · $500 night · rating 4.66 · picture kit image (card 359:2732)
- Groveland, California · Yosemite National Park · Oct 23 - 28 · $289 night · rating 4.91 · picture kit image (card 359:2733)
- Private room in San Francisco · Private Room & Balcony-Connected... · Oct 23 - 28 · $289 night · rating 4.91 · picture kit image (card 359:2734)
- Groveland, California · Yosemite National Park · Oct 23 - 28 · $289 night · rating 4.91 · picture kit image (card 359:2735)
- Private room in San Francisco · Private Room & Balcony-Connected... · Oct 23 - 28 · $289 night · rating 4.91 · picture kit image (card 359:2737)
- Groveland, California · Yosemite National Park · Oct 23 - 28 · $289 night · rating 4.91 · picture kit image (card 359:2738)
- Glacier Pines Cabin · Entire cabin · Feb 6 - 11 · $500 night · rating 4.66 · picture kit image (card 359:2739)
- Groveland, California · Yosemite National Park · Oct 23 - 28 · $289 night · rating 4.91 · picture kit image (card 359:2740)

Filters:

- Category tabs: Stays (selected), Dome
- Property-type icons: house, Apartment, Guesthouse, Hotel (icons only; no labels on the frame)
- Date pill: Choose dates · I'm flexible

Header compact search pill:

- Anywhere · Any week · Add guests

Expanded search (Navigation):

- Where · Search destinations
- Check-in · Add dates
- Check-out · Add dates
- Who · Add guests

Pagination:

- 1 · 2 · 3 · 4 · 5 · 6 · ellipses

Inspiration section (sample of labels on the frame):

- Heading: Inspiration for future getaways
- Tabs: Popular · Arts & culture · Beach · Mountains · Outdoors · Things to do · Travel tips & inspiration · Airbnb-friendly apartments
- Destination pairs as drawn, for example: Washington · Apartment rentals; West Palm Beach · Cottage rentals; Savannah · Villa rentals; Manhattan · Vacation rentals; Kansas City · Apartment rentals; Destin · House rentals; Amsterdam · Cabin rentals; St. Petersburg · Vacation rentals; Las Vegas · House rentals; Cartagena · Villa rentals; Milan · Condo rentals; Pocono Mountains · Monthly Rentals; Sacramento · Apartment rentals; Jersey City · House rentals; Broken Bow · Cottage rentals; Osaka · House rentals; Sarasota · House rentals
- Show more

Footer links (as drawn):

- Support: Help Center · Get help with a safety issue · AirCover · Travel insurance · Anti-discrimination · Disability support · Cancellation options · Report neighborhood concern
- Hosting: Airbnb your home · Airbnb your hotel · Airbnb your experience · Airbnb your service · AirCover for Hosts · Earnings Protection · Hosting resources · Community Center · Hosting responsibly · Airbnb-friendly apartments · Join a free hosting class · Find a co-host · Refer a host
- Airbnb: 2026 Summer Release · Newsroom · Careers · Investors · Gift cards · Airbnb.org emergency stays
- Bottom bar: © 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices · English (US) · ₩ KRW · social icons

Photos / icons:

- Hero band · picture kit image (node 360:3568)
- Stay card photos · picture kit images on each card (export listing photos into `my-assets` later if the build needs local files)
- Header logo, compact search icon, globe, menu, avatar, expanded search button, property-type icons, heart, photo dots, pagination chips, footer social icons · picture none or kit assets (export into `my-assets` later if the build needs them)

## 4. What does each section do?

**Home**

- Header, logo: goes to /
- Header, compact search pill: nothing, just shows it
- Header, "Become a Host" link: nothing, just shows it
- Header, globe button: nothing, just shows it
- Header, menu / avatar button: nothing, just shows it (menu stays closed)
- Hero image: nothing, just shows it
- Expanded search (Where / Check-in / Check-out / Who / search button): nothing, just shows it
- Filters, category tabs: the clicked tab becomes the selected tab. Nothing else changes.
- Filters, property-type icons: nothing, just shows them
- Filters, "Choose dates" / "I'm flexible": nothing, just shows them
- Listing grid, a stay card: goes to /listing
- Listing grid, heart: turns full or empty when clicked. Not saved after the page reloads.
- Listing grid, picture dots: nothing, just shows them
- Pagination chips / ellipses: nothing, just shows them
- Inspiration tabs / destination links / "Show more": nothing, just shows them
- Footer Support / Hosting / Airbnb links: nothing, just shows them
- Footer bottom bar (Privacy, Terms, language, currency, social): nothing, just shows them

> **Rule for the AI:** If the Figma design shows something people can use (a button, link, icon, input box, tab, toggle…) and this part doesn't say what it does, **don't guess.** Write it as a question (`[NEEDS CLARIFICATION]`) and ask me with choices before building it. "Leave it out for now" is a fine choice.

## 5. Do you have design rules?

- Left and right page margin: 80px for the Filters and the Listing grid (Content / Listing gallery paddingLeft / paddingRight = 80)
- Space between sections: Content paddingTop 32px above Filters; Content itemSpacing 32px between Filters and listing rows and between the two listing rows; Content paddingBottom 48px
- Space between cards (gap): about 23px between stay cards in one row (rows use space-between; measured gap ≈ 23px)
- Widest content: 1280px (the page frame is 1440px wide; live frame height is 2714px)
- Cards in one row: 4 on a computer. This page is designed for a computer only (1440px).
- Other rules:
  - Stay cards are about 303px wide and 387px tall
  - Hero image band is about 1440 x 343
  - Expanded Navigation is about 743 x 64 at about x=345, y=473
  - Filters row is about 49px tall and 1280px wide
  - Pagination row is about 499 x 40, centered under the grid
  - Footer area under the gallery is about 1440 x 1100 (inspiration block + footer columns + bottom bar)
  - Corners: rounded on cards and photo areas (follow the Figma / kit)
  - Type on this frame uses Inter (Regular / Medium / Semi Bold as drawn)
  - Colours and fonts always come from my Figma file through the kit's tokens

> **Rule for the AI:** For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.
