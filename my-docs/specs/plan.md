# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/fWnTnGkosG4zddkOdQ3KHM/Airbnb-UI-Kit--Community-?node-id=359-2717
- Mood words: Clean, minimal, warm

### Token intent

- Main action: Draw attention to the primary action (search button, selected tab)
- Text: Colors and fonts come from the Figma file through the kit's tokens
- Notes from the documents: Colors and fonts come from the Figma file through the kit's tokens. Font is Inter (Regular / Medium / Semi Bold).

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Search | Expanded search bar (Where / Check-in / Check-out / Who) | FR-001 |
| Tabs | Filter category tabs; Inspiration category tabs | FR-004, Story 3 |
| Card | Stay cards in the listing grid; Sleep-area gallery cards; Reservation Confirmation Card | Story 1, Story 4, Story 5, FR-002, FR-007, FR-013 |
| Pagination | Pagination chips under the listing grid | Story 2 |
| Link | "Become a Host" link; Footer links; "Show more" link; Inspiration destination links; "Terms of Service" link; "Learn more about how AirCover protects your booking" link | FR-005, FR-006, Story 3, FR-016 |
| Button | Search button (round pink/red); "Reserve" button | FR-001, FR-010 |
| IconButton | Globe button; Menu/avatar button; Heart icon on cards; Property-type icons | FR-004, FR-005 |
| Text | Headings, labels, prices, ratings, footer text; Property highlight callout; Review scores and guest review | FR-001, FR-006, FR-008, FR-009 |
| Accordion | AirCover accordion on Listing Detail (closed) and Booking Confirmation (open) | FR-009, FR-016 |
| Textarea | "Message the host" textarea on Listing Detail | FR-012 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | Showing a listing gallery where guests browse places to stay | Story 1, 2, 3 |
| Listing Detail | /listing | Listing Detail | Showing one stay with its sleep-area photos, highlights, AirCover info, reviews and price | Story 4 |
| Booking Confirmation | /booking | Booking Confirmation | Showing a booking confirmation summary of the stay and its price. No payment form | Story 5 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Link, IconButton, Text | Logo (left); "Anywhere" · "Any week" · "Add guests" (compact search pill); "Become a Host" (link); globe icon; menu + avatar icon (red notification dot) |
| Hero image | Text | Full-width photo band (about 1440 × 343), kit image of a large building by water at dusk |
| Expanded search | Search, Button | "Where" / "Search destinations"; "Check-in" / "Add dates"; "Check-out" / "Add dates"; "Who" / "Add guests"; round search button |
| Filters | Tabs, IconButton | Category tabs: "Stays" (selected), "Dome"; Property-type icons: house, Apartment, Guesthouse, Hotel; Date pill: "Choose dates" · "I'm flexible" |
| Listing grid | Card, IconButton | 8 stay cards (2 rows × 4). Card 1: "Glacier Pines Cabin" · "Entire cabin" · "Feb 6 - 11" · "$500 night" · 4.66. Card 2: "Groveland, California" · "Yosemite National Park" · "Oct 23 - 28" · "$289 night" · 4.91. Card 3: "Private room in San Francisco" · "Private Room & Balcony-Connected..." · "Oct 23 - 28" · "$289 night" · 4.91. Card 4: "Groveland, California" · "Yosemite National Park" · "Oct 23 - 28" · "$289 night" · 4.91. Card 5: "Private room in San Francisco" · "Private Room & Balcony-Connected..." · "Oct 23 - 28" · "$289 night" · 4.91. Card 6: "Groveland, California" · "Yosemite National Park" · "Oct 23 - 28" · "$289 night" · 4.91. Card 7: "Glacier Pines Cabin" · "Entire cabin" · "Feb 6 - 11" · "$500 night" · 4.66. Card 8: "Groveland, California" · "Yosemite National Park" · "Oct 23 - 28" · "$289 night" · 4.91 |
| Pagination | Pagination | Chips "1" "2" "3" "4" "5" "6" and ellipses (chip "1" selected) |
| Inspiration | Tabs, Link | Heading: "Inspiration for future getaways"; Tabs: "Popular" · "Arts & culture" · "Beach" · "Mountains" · "Outdoors" · "Things to do" · "Travel tips & inspiration" · "Airbnb-friendly apartments"; Destinations: "Washington" · "Apartment rentals"; "West Palm Beach" · "Cottage rentals"; "Savannah" · "Villa rentals"; "Manhattan" · "Vacation rentals"; "Kansas City" · "Apartment rentals"; "Destin" · "House rentals"; "Amsterdam" · "Cabin rentals"; "St. Petersburg" · "Vacation rentals"; "Las Vegas" · "House rentals"; "Cartagena" · "Villa rentals"; "Milan" · "Condo rentals"; "Pocono Mountains" · "Monthly Rentals"; "Sacramento" · "Apartment rentals"; "Jersey City" · "House rentals"; "Broken Bow" · "Cottage rentals"; "Osaka" · "House rentals"; "Sarasota" · "House rentals"; "Show more" link |
| Footer | Link, Text | Support: "Help Center" · "Get help with a safety issue" · "AirCover" · "Travel insurance" · "Anti-discrimination" · "Disability support" · "Cancellation options" · "Report neighborhood concern". Hosting: "Airbnb your home" · "Airbnb your hotel" · "Airbnb your experience" · "Airbnb your service" · "AirCover for Hosts" · "Earnings Protection" · "Hosting resources" · "Community Center" · "Hosting responsibly" · "Airbnb-friendly apartments" · "Join a free hosting class" · "Find a co-host" · "Refer a host". Airbnb: "2026 Summer Release" · "Newsroom" · "Careers" · "Investors" · "Gift cards" · "Airbnb.org emergency stays". Bottom bar: "© 2026 Airbnb, Inc." · "Privacy" · "Terms" · "Your Privacy Choices" · "English (US)" · "₩ KRW" · social icons |

#### Listing Detail (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Link, IconButton, Text | Logo (left); "Anywhere" · "Any week" · "Add guests" (compact search pill); "Become a Host" (link); globe icon; menu + avatar icon (red notification dot) |
| Hero image | Text | Full-width photo band (about 1440 × 343), kit image of a snowy cabin with hot tub at night |
| Sleep gallery | Card | 3 sleep cards in one row (about 1280 wide, 268 tall; gap 24px). Card 1: "Bedroom 1" · "1 queen bed". Card 2: "Bedroom 2" · "1 single bed". Card 3: "Living room" · "1 living room" |
| Property highlight | Text | "This is a rare find. Glacier Pines Cabin on Airbnb is usually fully booked." with a diamond icon |
| Smaller sleep row | Card | 3 smaller cards: "Bedroom 1" · "1 queen bed"; "Bedroom 2" · "1 single bed"; "Bedroom 3" · "1 living room" |
| AirCover accordion | Accordion | Header: "What is AirCover?" (closed on this page) |
| Show more link | Link | "Show more" with a small arrow |
| Reviews | Text | Review scale: "Cleanliness" · 4.8; "Accuracy" · 4.8; "Communication" · 4.8; "Location" · 4.8; "Check-in" · 4.8; "Value" · 4.8. Guest review: "Hanna" · "January 2023" · "We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee." |
| Reservation card | Card, Button, Text | Struck "$500"; "$440" "night"; "4.66"; "110 reviews". "CHECK-IN" "2/6/2023"; "CHECKOUT" "2/11/2023"; "GUESTS" "1 guest". Button: "Reserve". Small text: "You won't be charged yet". Price lines: "500 x 5 nights" · "$2,500"; "Long stay discount" · "-$300"; "Cleaning fee" · "$200"; "Service fee" · "$0"; "Total before taxes" · "$2,400" |
| Message the host | Textarea, Text | Label: "Message the host"; Placeholder: "Optional placeholder text" |
| Inspiration + Footer | Tabs, Link, Text | Same pattern as Home page: "Inspiration for future getaways" section, then Support / Hosting / Airbnb columns, then bottom bar |

#### Booking Confirmation (/booking)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Link, IconButton, Text | Logo (left); "Anywhere" · "Any week" · "Add guests" (compact search pill); "Become a Host" (link); globe icon; menu + avatar icon (red notification dot) |
| Reservation Confirmation Card | Card, Text, Link | "Entire cabin"; "Glacier Pines Cabin (New Hot Tub Installed!)"; "4.66" "(110 reviews)"; "Superhost"; "Your booking is protected by" with AirCover mark. Heading: "Price details". Price lines: "500 x 5 nights" · "$2,500"; "Long stay discount" · "-$300"; "Cleaning fee" · "$200"; "Service fee" · "$0"; "Total (USD)" · "$2,400" |
| AirCover accordion | Accordion, Link | Header: "What is AirCover?" (open). Body: "AirCover is comprehensive protection included for free with every booking. It includes protection from Host cancellations, listing inaccuracies, and other issues like trouble checking in, as well as a 24-hour safety line." Link: "Learn more about how AirCover protects your booking" |
| Terms link | Link | "Terms of Service" |
| Inspiration + Footer | Tabs, Link, Text | Same pattern as Home page: "Inspiration for future getaways" section, then Support / Hosting / Airbnb columns, then bottom bar |

### Data and actions

- Stay card click → goes to /listing (from page-1-home.md)
- Heart icon click → toggles full/empty, not saved after reload (from page-1-home.md)
- Category tab click → that tab becomes selected, nothing else changes (from page-1-home.md)
- All other controls on Home are display-only (from page-1-home.md)
- "Reserve" button click → goes to /booking (from page-2-listing.md)
- All controls on Listing Detail except "Reserve" are display-only (from page-2-listing.md)
- "Message the host" textarea: display-only; nothing is sent (from page-2-listing.md)
- All controls on Booking Confirmation are display-only; no pay action (from page-3-booking.md)

### Layout rules (from page-1-home.md)

- Left/right page margin: 80px (Filters and Listing grid)
- Space above Filters: 32px; between Filters and listing rows and between rows: 32px; below listing area: 48px
- Card gap: about 23px
- Max content width: 1280px (page frame 1440px)
- Cards per row: 4 (desktop only, 1440px)
- Stay card size: about 303 × 387px
- Hero image: about 1440 × 343
- Expanded search: about 743 × 64 at x=345, y=473
- Filters row: about 49px tall, 1280px wide
- Pagination row: about 499 × 40, centered under grid
- Corners: rounded on cards and photo areas (follow Figma / kit)
- Font: Inter (Regular / Medium / Semi Bold)
- Colors and fonts from Figma through kit tokens

### Layout rules (from page-2-listing.md)

- Left/right page margin: 80px (Content / Listing detail)
- Space above content: paddingTop 32px; between sleep gallery and detail body: itemSpacing 32px; below content: paddingBottom 48px; main column itemSpacing about 24px
- Sleep gallery card gap: 24px; between main column and reservation card: about 48px (Detail body itemSpacing 48)
- Max content width: 1280px (main column about 820px, reservation card 373px). Page frame 1440px wide; live frame height 2710px
- Sleep gallery: 3 cards in one row, about 268px tall; each card about 319px wide
- Reservation card: 373px wide, 532px tall, rounded corners, soft shadow
- Message the host block: about 661 × 172
- Footer area under content: about 1440 × 1100
- Desktop only (1440px)

### Layout rules (from page-3-booking.md)

- Left/right page margin: 80px (Content / Booking confirmation)
- Space above content: paddingTop about 40px; below content: paddingBottom about 56px
- Between confirmation card and AirCover block: about 48px (Confirmation body itemSpacing 48)
- Max content width: 1280px (left card about 477px wide; right column 628px). Page frame 1440px wide; live frame height 1787px
- 2 columns: confirmation card on the left, AirCover / Terms on the right
- Reservation Confirmation Card: about 477px wide (inner white card about 477 × 509)
- Footer area under content: about 1440 × 1100
- Desktop only (1440px)
