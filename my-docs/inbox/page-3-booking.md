# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

<!--
This file follows the "one file per page" way. It covers the Booking Confirmation page only.
Every answer in parts 1, 2, 3 and 5 was read from Cindy's live Figma frame "Booking Confirmation — summary" (node 360:3458, 1440 x 1787) in fileKey fWnTnGkosG4zddkOdQ3KHM (Airbnb UI Kit — Community?).
Part 4 is not fully in Figma. Figma shows what a thing looks like, not what it does, so every line in part 4 is a choice to check.
Brief requirement: Booking Confirmation is a summary page that confirms the booking. No payment form is required.
This page must NOT include: "Confirm and pay", payment steps, payment method, credit-card fields, checkout buttons, or any pay-now / Klarna-style choices. Live frame scan found none of those strings.
Kit demo copy is described as drawn on this Confirmation frame (Glacier Pines Cabin (New Hot Tub Installed!); 500 x 5 nights · $2,500; Long stay discount -$300; Cleaning $200; Service $0; Total (USD) $2,400). Do not rename stays or change prices to match another page.
This page is a demo. Nothing is really booked or paid.
Only rearrange existing Airbnb UI Kit components. Do not invent new components.
Draft for CK review — not approved. Do not treat this as an approved plan.
-->

## 1. What pages are you building?

- Booking Confirmation
  - Address: /booking
  - Tab title: Booking Confirmation
  - For: showing a booking confirmation summary of the stay and its price. No payment form.

## 2. Do you have a Figma link for each page?

- Booking Confirmation: https://www.figma.com/design/fWnTnGkosG4zddkOdQ3KHM/Airbnb-UI-Kit--Community-?node-id=360-3458

## 3. What sections does each page have?

**Booking Confirmation**

1. Header: Airbnb logo on the left. In the middle a compact search pill with "Anywhere", "Any week", "Add guests" and a round search button. On the right: link "Become a Host", a globe icon button, a menu button with a profile picture (red notification dot on the avatar). Profile menu is closed on this frame.
2. Confirmation body (two columns, about 1280 wide, gap about 48px; content paddingTop about 40px):
   - Reservation Confirmation Card (left): stay thumbnail (kit image), type "Entire cabin", name "Glacier Pines Cabin (New Hot Tub Installed!)", rating "4.66" "(110 reviews)", "Superhost", line "Your booking is protected by" with AirCover mark, heading "Price details", 4 price lines, "Total (USD)" "$2,400"
   - Confirmation details (right): Accordion "What is AirCover?" open with body text and link "Learn more about how AirCover protects your booking"; then link "Terms of Service"
3. Footer area: "Inspiration for future getaways" (tabs + destination grid + "Show more"), then three link columns Support / Hosting / Airbnb, then bottom bar "© 2026 Airbnb, Inc.", "Privacy", "Terms", "Your Privacy Choices", "English (US)", "₩" / "KRW", and social icons

There is no "Confirm and pay" title, no back-to-pay button, no payment steps, no payment method box, no credit-card fields, no "Choose when to pay", no Klarna, and no checkout button on this frame. Payment UI is out of scope for this page.

**Things the pages show** (stays, menu items, products…)

Reservation Confirmation Card (as drawn):

- Entire cabin
- Glacier Pines Cabin (New Hot Tub Installed!)
- 4.66 (110 reviews) · Superhost
- Your booking is protected by · aircover mark
- Price details:
  - 500 x 5 nights · $2,500
  - Long stay discount · -$300
  - Cleaning fee · $200
  - Service fee · $0
  - Total (USD) · $2,400
- Stay thumbnail · picture kit image

AirCover (open accordion body text on the frame):

- AirCover is comprehensive protection included for free with every booking. It includes protection from Host cancellations, listing inaccuracies, and other issues like trouble checking in, as well as a 24-hour safety line.
- Link: Learn more about how AirCover protects your booking

Other links:

- Terms of Service (in the right column)
- Inspiration / footer links as on the frame (including Show more)

Header compact search pill:

- Anywhere · Any week · Add guests

Footer (sample labels as drawn):

- Inspiration for future getaways · Popular · Arts & culture · Beach · Mountains · Outdoors · Things to do · Travel tips & inspiration · Airbnb-friendly apartments · Show more
- Support / Hosting / Airbnb column links as on the frame
- © 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices · English (US) · ₩ KRW · social icons

Photos / icons:

- Confirmation card stay thumbnail · picture kit image
- Header logo, search icon, globe, menu, avatar, AirCover mark, Superhost icon, footer social icons · kit assets (export into `my-assets` later if the build needs them)

## 4. What does each section do?

**Booking Confirmation**

- Header, logo: goes to /
- Header, search pill: nothing, just shows it
- Header, "Become a Host" link, globe button, menu button: nothing, just shows them
- Reservation Confirmation Card: nothing, just shows it (summary only; no pay action)
- AirCover accordion: nothing, just shows it
- "Learn more about how AirCover protects your booking" link: nothing, just shows it
- "Terms of Service" link in the right column: nothing, just shows it
- Footer Inspiration / Support / Hosting / Airbnb / bottom bar: nothing, just shows them

Do not add a Confirm and pay button, a payment method step, credit-card fields, Choose when to pay, Klarna, or any checkout action. This page only shows the confirmation summary.

> **Rule for the AI:** If the Figma design shows something people can use (a button, link, icon, input box, tab, toggle…) and this part doesn't say what it does, **don't guess.** Write it as a question (`[NEEDS CLARIFICATION]`) and ask me with choices before building it. "Leave it out for now" is a fine choice.

## 5. Do you have design rules?

- Left and right page margin: 80px for Content / Booking confirmation (paddingLeft / paddingRight = 80)
- Space between sections: Content paddingTop about 40px; Content paddingBottom about 56px
- Space between cards (gap): about 48px between the Reservation Confirmation Card and the right-column AirCover block (Confirmation body itemSpacing 48)
- Widest content: 1280px (left card about 477px wide; right column 628px). The page frame is 1440px wide; live frame height is 1787px
- Cards in one row: 2 columns — confirmation card on the left, AirCover / Terms on the right. This page is designed for a computer only (1440px)
- Other rules:
  - The Reservation Confirmation Card instance is about 477px wide (inner white card surface about 477 x 509 on the frame; follow Figma layout / clipping as drawn)
  - Corners: follow the Figma / kit on the card and photo
  - Footer area under the content is about 1440 x 1100
  - Type on this frame uses Inter (Regular / Medium / Semi Bold as drawn)
  - Colours and fonts always come from my Figma file through the kit's tokens

> **Rule for the AI:** For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.
