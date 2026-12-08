# Spec: Airbnb clone

## User stories

### Story 1 — Browse listing gallery (Priority: P1)

As a guest, I want to browse a gallery of stay listings so that I can find a place to stay.

Why P1: The Home page is the main entry point and its core purpose is showing listings.

Acceptance scenarios:

1. Given I am on the Home page, When the page loads, Then I see a grid of 8 stay cards in 2 rows of 4, each showing a photo, title, subtitle, dates, price per night and rating.
2. Given I see the listing grid, When I click a stay card, Then I go to the /listing page for that stay.
3. Given I see a stay card, When I click the heart icon, Then the heart toggles between full and empty. The choice is not saved after reload.

### Story 2 — Search and filter stays (Priority: P2)

As a guest, I want to see search and filter controls so that I can narrow down listings.

Acceptance scenarios:

1. Given I am on the Home page, When the page loads, Then I see a compact search pill in the header ("Anywhere", "Any week", "Add guests") and an expanded search bar below the hero ("Where", "Check-in", "Check-out", "Who", search button).
2. Given I see the filter row, When I click a category tab, Then that tab becomes selected. Nothing else changes.
3. Given I see the pagination chips, When the page loads, Then I see chips "1" through "6" and an ellipses control, with chip "1" appearing selected.

### Story 3 — Explore inspiration destinations (Priority: P3)

As a guest, I want to see inspiration destinations so that I can discover new places.

Acceptance scenarios:

1. Given I scroll to the inspiration section, When the page loads, Then I see the heading "Inspiration for future getaways", category tabs, a grid of destination/rental-type pairs, and a "Show more" link.

### Story 4 — View listing details (Priority: P1)

As a guest, I want to see the details of a stay so that I can decide whether to book it.

Why P1: The Listing Detail page is the second step in the three-page flow (Home → Listing Detail → Booking Confirmation).

Acceptance scenarios:

1. Given I click a stay card on the Home page, When the /listing page loads, Then I see a hero image, a sleep-area gallery (3 cards: Bedroom 1 · 1 queen bed, Bedroom 2 · 1 single bed, Living room · 1 living room), and a detail body with a property highlight, a smaller sleep/amenity row, an AirCover accordion, reviews and a reservation card.
2. Given I see the reservation card, When the page loads, Then I see the price "$440 night" (with "$500" struck), rating "4.66", "110 reviews", check-in/check-out/guests boxes, a "Reserve" button and price lines totaling "$2,400".
3. Given I see the reservation card, When I click the "Reserve" button, Then I go to the /booking page.

### Story 5 — View booking confirmation (Priority: P1)

As a guest, I want to see a booking confirmation summary so that I can review my stay details.

Why P1: The Booking Confirmation page is the final step in the three-page flow.

Acceptance scenarios:

1. Given I click "Reserve" on the Listing Detail page, When the /booking page loads, Then I see a Reservation Confirmation Card with the stay thumbnail, type "Entire cabin", name "Glacier Pines Cabin (New Hot Tub Installed!)", rating "4.66" "(110 reviews)", "Superhost", AirCover protection line, price details and "Total (USD)" "$2,400".
2. Given I see the confirmation page, When the page loads, Then I see an open AirCover accordion with body text and a "Learn more about how AirCover protects your booking" link, and a "Terms of Service" link.
3. Given I am on the Booking Confirmation page, When the page loads, Then I see no payment form, no credit-card fields, no "Confirm and pay" button and no checkout action.

## Edge cases

- Not planned (demo with fixed data)

## Functional requirements

- FR-001: The site MUST display a Home page with a listing gallery at route /.
- FR-002: The site MUST show stay cards with photo, title, subtitle, dates, price and rating.
- FR-003: Users MUST be able to toggle the heart icon on a stay card (not persisted).
- FR-004: Users MUST be able to click a category tab to select it (display only, no listing change).
- FR-005: The site MUST show a header with Airbnb logo, compact search pill, "Become a Host" link, globe icon and menu/avatar button.
- FR-006: The site MUST show a footer with Support, Hosting and Airbnb link columns and a bottom bar.
- FR-007: The site MUST display a Listing Detail page at route /listing with a hero image, sleep-area gallery, detail body and reservation card.
- FR-008: The Listing Detail page MUST show a property highlight: "This is a rare find. Glacier Pines Cabin on Airbnb is usually fully booked."
- FR-009: The Listing Detail page MUST show an AirCover accordion (closed), a "Show more" link, and review scores (Cleanliness, Accuracy, Communication, Location, Check-in, Value — each 4.8) with a guest review.
- FR-010: The Listing Detail page MUST show a reservation card with price "$440 night" (struck "$500"), rating "4.66", "110 reviews", date/guest boxes, "Reserve" button and price lines totaling "$2,400".
- FR-011: The "Reserve" button on the Listing Detail page MUST navigate to /booking.
- FR-012: The Listing Detail page MUST show a "Message the host" textarea (display-only; nothing is sent).
- FR-013: The site MUST display a Booking Confirmation page at route /booking with a Reservation Confirmation Card and an AirCover accordion (open).
- FR-014: The Booking Confirmation page MUST show the stay name "Glacier Pines Cabin (New Hot Tub Installed!)", type "Entire cabin", rating "4.66" "(110 reviews)", "Superhost", AirCover protection line and price details totaling "$2,400".
- FR-015: The Booking Confirmation page MUST NOT include any payment form, credit-card fields, "Confirm and pay" button, or checkout action.
- FR-016: The Booking Confirmation page MUST show a "Terms of Service" link and an AirCover accordion with body text and a "Learn more about how AirCover protects your booking" link.

## Key entities

- Stay card: title, subtitle, dates, price per night, rating, photo, heart state
- Filter category: label, icon, selected state
- Inspiration destination: place name, rental type
- Sleep area: room name, bed type, photo
- Reservation card: price per night, original price (struck), rating, review count, check-in date, check-out date, guest count, price lines, total
- Review category: label, score
- Guest review: name, date, text, avatar

## Success criteria

- SC-001: Home page shows 8 stay cards matching the Figma layout
- SC-002: Listing Detail page shows the sleep gallery, detail body, reservation card and reviews matching the Figma layout
- SC-003: Booking Confirmation page shows the confirmation card and AirCover accordion matching the Figma layout
- SC-004: The three-page flow works: Home card click → /listing, Reserve button → /booking

## Clarifications

### Session 2026-12-07

- Q: What is the name of your project? → A: Airbnb clone (chosen in chat)
- Q: Who is the main audience for this site? → A: Guests browsing stays (chosen in chat)
- Q: What three mood words describe the look of the site? → A: Clean, minimal, warm (chosen in chat)
- Q: What is explicitly NOT part of this project? → A: Both payment and login (chosen in chat)
- Q: How would you describe your project in one sentence? → A: An Airbnb-style site for browsing stay listings (chosen in chat)
- Q: What do guests want to do on this site? → A: Browse stays, filter by category, explore destinations (chosen in chat)
- Q: What are 3–5 principles your project follows? → A: Browse-first layout, Display-only controls, Figma-driven design, Desktop-only (1440px) (chosen in chat)
- Q: How should the website talk to its users? → A: Friendly, clear, concise (chosen in chat)
- Q: What is the tab title for the Home page? → A: Home (chosen in chat)
- Q: What happens when a listing has no photo or there are no listings? → A: Leave it out for now (chosen in chat)
- Q: How will you know the website works? → A: Home page shows 8 stay cards matching the Figma layout (chosen in chat)
- Q: What should the main action color do? → A: Draw attention to the primary action (search) (chosen in chat)
