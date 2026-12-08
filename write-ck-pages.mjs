import { writeFileSync } from "node:fs";

const dests = [
  ["Washington", "Apartment rentals"],
  ["West Palm Beach", "Cottage rentals"],
  ["Savannah", "Villa rentals"],
  ["Manhattan", "Vacation rentals"],
  ["Kansas City", "Apartment rentals"],
  ["Destin", "House rentals"],
  ["Amsterdam", "Cabin rentals"],
  ["St. Petersburg", "Vacation rentals"],
  ["Las Vegas", "House rentals"],
  ["Cartagena", "Villa rentals"],
  ["Milan", "Condo rentals"],
  ["Pocono Mountains", "Monthly Rentals"],
  ["Sacramento", "Apartment rentals"],
  ["Jersey City", "House rentals"],
  ["Broken Bow", "Cottage rentals"],
  ["Osaka", "House rentals"],
  ["Sarasota", "House rentals"],
];

const destJsx = dests
  .map(
    ([c, t], i) =>
      `<a key="d${i}" className="ck-dest" href="#"><span className="ck-dest__city">${c}</span><span className="ck-dest__type">${t}</span></a>`
  )
  .join("");

const footerBlock = (prefix) => `
      <section className="ck-inspire">
        <h2 className="ck-inspire__title">Inspiration for future getaways</h2>
        <div className="ck-inspire__tabs">
          <button type="button" className="ck-inspire__tab is-active">Popular</button>
          <button type="button" className="ck-inspire__tab">Arts &amp; culture</button>
          <button type="button" className="ck-inspire__tab">Beach</button>
          <button type="button" className="ck-inspire__tab">Mountains</button>
          <button type="button" className="ck-inspire__tab">Outdoors</button>
          <button type="button" className="ck-inspire__tab">Things to do</button>
          <button type="button" className="ck-inspire__tab">Travel tips &amp; inspiration</button>
          <button type="button" className="ck-inspire__tab">Airbnb-friendly apartments</button>
        </div>
        <div className="ck-inspire__grid">${destJsx}<button type="button" className="ck-dest ck-dest--more">Show more</button></div>
      </section>
      <section className="ck-site-links">
        <div className="ck-site-links__col"><h3>Support</h3>
          <a href="#">Help Center</a><a href="#">Get help with a safety issue</a><a href="#">AirCover</a><a href="#">Travel insurance</a><a href="#">Anti-discrimination</a><a href="#">Disability support</a><a href="#">Cancellation options</a><a href="#">Report neighborhood concern</a>
        </div>
        <div className="ck-site-links__col"><h3>Hosting</h3>
          <a href="#">Airbnb your home</a><a href="#">Airbnb your hotel</a><a href="#">Airbnb your experience</a><a href="#">Airbnb your service</a><a href="#">AirCover for Hosts</a><a href="#">Earnings Protection</a><a href="#">Hosting resources</a><a href="#">Community Center</a><a href="#">Hosting responsibly</a><a href="#">Airbnb-friendly apartments</a><a href="#">Join a free hosting class</a><a href="#">Find a co-host</a><a href="#">Refer a host</a>
        </div>
        <div className="ck-site-links__col"><h3>Airbnb</h3>
          <a href="#">2026 Summer Release</a><a href="#">Newsroom</a><a href="#">Careers</a><a href="#">Investors</a><a href="#">Gift cards</a><a href="#">Airbnb.org emergency stays</a>
        </div>
      </section>
      <section className="ck-legal">
        <div className="ck-legal__left">© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices</div>
        <div className="ck-legal__right">
          <span>English (US)</span>
          <span>₩ KRW</span>
          <span className="ck-social" aria-hidden="true">f</span>
          <span className="ck-social" aria-hidden="true">𝕏</span>
          <span className="ck-social" aria-hidden="true">◎</span>
        </div>
      </section>`;

const headerFn = `
function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="ck-header">
      <a className="ck-header__logo" href="/"><img src={imageUrl("airbnb-logo")} alt="Airbnb" /></a>
      <div className="ck-header__pill" role="search">
        <span>Anywhere</span><i /><span>Any week</span><i /><span className="is-muted">Add guests</span>
        <button type="button" className="ck-icon-btn ck-icon-btn--coral" aria-label="Search">⌕</button>
      </div>
      <div className="ck-header__right">
        <button type="button" className="ck-linkish">Become a Host</button>
        <button type="button" className="ck-icon-btn" aria-label="Language"><img src={imageUrl("header-globe")} alt="" /></button>
        <div className="ck-user-wrap">
          <button type="button" className="ck-user-pill" aria-expanded={open} aria-haspopup="menu" onClick={() => setOpen((v) => !v)}>
            <img src={imageUrl("header-menu")} alt="" className="ck-user-pill__menu" />
            <img src={imageUrl("header-avatar")} alt="" className="ck-user-pill__avatar" />
          </button>
          {open ? (
            <div className="ck-user-menu" role="menu">
              <button type="button" className="is-strong">Sign up</button>
              <button type="button">Log in</button>
              <hr />
              <button type="button">Host your home</button>
              <button type="button">Host an experience</button>
              <button type="button">Help</button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
`;

const home = `import { useState } from "react";
import { imageUrl } from "@/assets/images";
import "./HomePage.css";
import "./figma-match.css";

${headerFn}

const stays = [
  "stay-1-glacier-pines","stay-2-groveland","stay-3-sf-private","stay-4-groveland",
  "stay-5-sf-private","stay-6-groveland","stay-7-glacier-pines","stay-8-groveland",
];

export default function HomePage() {
  return (
    <main className="page-Home ck-page">
      <SiteHeader />
      <section className="ck-hero">
        <img src={imageUrl("home-hero")} alt="Featured stay" />
      </section>
      <section className="ck-mega-search" aria-label="Search stays">
        <button type="button" className="ck-mega-search__cell"><small>Where</small><span>Search destinations</span></button>
        <button type="button" className="ck-mega-search__cell"><small>Check-in</small><span>Add dates</span></button>
        <button type="button" className="ck-mega-search__cell"><small>Check-out</small><span>Add dates</span></button>
        <button type="button" className="ck-mega-search__cell ck-mega-search__cell--who"><small>Who</small><span>Add guests</span></button>
        <button type="button" className="ck-icon-btn ck-icon-btn--coral ck-icon-btn--lg" aria-label="Search">⌕</button>
      </section>
      <section className="ck-cats">
        <div className="ck-cats__tabs">
          <button type="button" className="ck-cats__tab is-active"><img src={imageUrl("ptype-house")} alt="" /><span>Stays</span></button>
          <button type="button" className="ck-cats__tab"><img src={imageUrl("ptype-house-2")} alt="" /><span>Dome</span></button>
          <button type="button" className="ck-cats__tab"><img src={imageUrl("ptype-apartment")} alt="" /><span>Apartment</span></button>
          <button type="button" className="ck-cats__tab"><img src={imageUrl("ptype-guesthouse")} alt="" /><span>Guesthouse</span></button>
          <button type="button" className="ck-cats__tab"><img src={imageUrl("ptype-hotel")} alt="" /><span>Hotel</span></button>
          <button type="button" className="ck-cats__tab"><img src={imageUrl("ptype-extra")} alt="" /><span>Cabin</span></button>
        </div>
        <div className="ck-cats__pills">
          <button type="button" className="ck-pill">Choose dates</button>
          <button type="button" className="ck-pill">I'm flexible</button>
        </div>
      </section>
      <section className="ck-gallery">
        {stays.map((id, i) => (
          <a key={id} className="ck-card" href="/listing">
            <div className="ck-card__media">
              <img src={imageUrl(id)} alt="Groveland, California stay" />
              <button type="button" className="ck-card__heart" aria-label="Save" onClick={(e) => e.preventDefault()}><img src={imageUrl("icon-heart")} alt="" /></button>
            </div>
            <div className="ck-card__row">
              <strong>Groveland, California</strong>
              <span className="ck-card__rating"><img src={imageUrl("icon-star")} alt="" />4.91</span>
            </div>
            <div className="ck-card__muted">Yosemite National Park</div>
            <div className="ck-card__muted">Oct 23 – 28</div>
            <div className="ck-card__price"><strong>$289</strong> night</div>
          </a>
        ))}
      </section>
      <nav className="ck-pager" aria-label="Pagination">
        <button type="button" className="is-active">1</button>
        <button type="button">2</button>
        <button type="button">3</button>
        <button type="button">4</button>
        <button type="button">5</button>
        <button type="button">6</button>
        <span className="ck-pager__ellipsis">…</span>
      </nav>
      <div className="ck-footer">${footerBlock("home")}</div>
    </main>
  );
}
`;

const listing = `import { useState } from "react";
import { imageUrl } from "@/assets/images";
import "./ListingDetailPage.css";
import "./figma-match.css";

${headerFn}

export default function ListingDetailPage() {
  const [tip, setTip] = useState(true);
  return (
    <main className="page-ListingDetail ck-page">
      <SiteHeader />
      <section className="ck-hero ck-hero--listing">
        <img src={imageUrl("listing-hero")} alt="Glacier Pines Cabin" />
      </section>
      <section className="ck-sleep-row">
        <figure className="ck-sleep">
          <img src={imageUrl("sleep-bedroom-1")} alt="Bedroom 1" />
          <figcaption><strong>Bedroom 1</strong><span>1 queen bed</span></figcaption>
        </figure>
        <figure className="ck-sleep">
          <img src={imageUrl("sleep-bedroom-2")} alt="Bedroom 2" />
          <figcaption><strong>Bedroom 2</strong><span>1 single bed</span></figcaption>
        </figure>
        <figure className="ck-sleep">
          <img src={imageUrl("sleep-living-room")} alt="Living room" />
          <figcaption><strong>Living room</strong><span>1 living room</span></figcaption>
        </figure>
      </section>
      <section className="ck-listing-body">
        <div className="ck-listing-main">
          <div className="ck-rare">
            <div>
              <strong>This is a rare find.</strong>
              <p>Hope's place on Airbnb is usually fully booked.</p>
            </div>
            <span className="ck-rare__gem" aria-hidden="true">◆</span>
          </div>
          <div className="ck-bed-cards">
            <div className="ck-bed-card"><span className="ck-bed-card__icon">🛏️</span><strong>Bedroom 1</strong><span>1 queen bed</span></div>
            <div className="ck-bed-card"><span className="ck-bed-card__icon">🛏️</span><strong>Bedroom 2</strong><span>1 single bed</span></div>
            <div className="ck-bed-card"><span className="ck-bed-card__icon">🛋️</span><strong>Bedroom 3</strong><span>1 sofa bed</span></div>
          </div>
          <details className="ck-acc" open>
            <summary>What is AirCover?</summary>
            <p>AirCover is comprehensive protection included for free with every booking. It includes protection from Host cancellations, listing inaccuracies, and other issues like trouble checking in, as well as a 24-hour safety line.</p>
          </details>
          <button type="button" className="ck-show-more">Show more ›</button>
          <div className="ck-ratings">
            {["Cleanliness","Accuracy","Communication","Location","Check-in","Value"].map((label) => (
              <div key={label} className="ck-rating-row">
                <span>{label}</span>
                <div className="ck-rating-bar"><i style={{ width: "96%" }} /></div>
                <strong>4.8</strong>
              </div>
            ))}
          </div>
          <article className="ck-review">
            <div className="ck-review__head">
              <img src={imageUrl("host-avatar")} alt="" className="ck-avatar" />
              <div><strong>Hanna</strong><span>January 2023</span></div>
            </div>
            <p>We had a delightful stay! We loved soaking in the tub, hiking in the area, tasting in Truckee.</p>
            {tip ? (
              <div className="ck-tip" role="dialog">
                <button type="button" className="ck-tip__close" aria-label="Close" onClick={() => setTip(false)}>×</button>
                <p>Get to know Jane better through reviews. Reviews can only be left by past guests or hosts.</p>
              </div>
            ) : null}
          </article>
          <div className="ck-message">
            <h3>Message the host</h3>
            <textarea placeholder="Optional placeholder text" rows={5} />
          </div>
        </div>
        <aside className="ck-reserve">
          <div className="ck-reserve__price">
            <span className="figma-strike">$500</span>
            <strong>$440</strong> <span>night</span>
          </div>
          <div className="ck-reserve__rating"><img src={imageUrl("icon-star")} alt="" />4.09 · 337 reviews</div>
          <div className="ck-reserve__box">
            <div><small>CHECK-IN</small><strong>2/6/2023</strong></div>
            <div><small>CHECKOUT</small><strong>2/11/2023</strong></div>
            <div className="ck-reserve__guests"><small>GUESTS</small><strong>1 guest</strong></div>
          </div>
          <a className="ck-reserve__btn" href="/booking">Reserve</a>
          <p className="ck-reserve__note">You won't be charged yet</p>
          <div className="ck-reserve__lines">
            <div><span>500 × 5 nights</span><span>$2,500</span></div>
            <div><span>Long stay discount</span><span>-$300</span></div>
            <div><span>Cleaning fee</span><span>$200</span></div>
            <div><span>Service fee</span><span>$0</span></div>
            <div className="is-total"><span>Total before taxes</span><span>$2,400</span></div>
          </div>
        </aside>
      </section>
      <div className="ck-footer">${footerBlock("listing")}</div>
    </main>
  );
}
`;

const booking = `import { useState } from "react";
import { imageUrl } from "@/assets/images";
import "./BookingConfirmationPage.css";
import "./figma-match.css";

${headerFn}

export default function BookingConfirmationPage() {
  return (
    <main className="page-BookingConfirmation ck-page">
      <SiteHeader />
      <section className="ck-booking">
        <article className="ck-booking-card">
          <div className="ck-booking-card__top">
            <img src={imageUrl("booking-thumb")} alt="Glacier Pines Cabin" />
            <div>
              <small>Entire cabin</small>
              <h1>Glacier Pines Cabin (New Hot Tub Installed!)</h1>
              <div className="ck-booking-card__meta"><img src={imageUrl("icon-star")} alt="" />4.66 (110 reviews) · Superhost</div>
            </div>
          </div>
          <p className="ck-booking-card__cover">Your booking is protected by <img src={imageUrl("aircover-mark")} alt="aircover" className="ck-aircover" /></p>
          <h2>Price details</h2>
          <div className="ck-reserve__lines">
            <div><span className="is-linkish">500 × 5 nights</span><span>$2,500</span></div>
            <div><span className="is-linkish">Long stay discount</span><span>-$300</span></div>
            <div><span className="is-linkish">Cleaning fee</span><span>$200</span></div>
            <div><span className="is-linkish">Service fee</span><span>$0</span></div>
            <div className="is-total"><span>Total (USD)</span><span>$2,400</span></div>
          </div>
        </article>
        <aside className="ck-booking-side">
          <details className="ck-acc" open>
            <summary>What is AirCover?</summary>
            <p>AirCover is comprehensive protection included for free with every booking. It includes protection from Host cancellations, listing inaccuracies, and other issues like trouble checking in, as well as a 24-hour safety line.</p>
          </details>
          <a className="ck-underline" href="/booking">Learn more about how AirCover protects your booking</a>
          <hr />
          <a className="ck-tos" href="/booking">Terms of Service</a>
        </aside>
      </section>
      <div className="ck-footer">${footerBlock("booking")}</div>
    </main>
  );
}
`;

writeFileSync("my-website/pages/HomePage.tsx", home);
writeFileSync("my-website/pages/ListingDetailPage.tsx", listing);
writeFileSync("my-website/pages/BookingConfirmationPage.tsx", booking);
console.log("pages written", home.length, listing.length, booking.length);
