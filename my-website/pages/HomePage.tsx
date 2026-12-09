import { useState } from "react";
import { imageUrl } from "@/assets/images";
import { MainNavigation, ExpandedStaysNavigation } from "@/components/Navigation/Navigation";
import "./HomePage.css";

const stays = [
  { id: "stay-1-glacier-pines", title: "Glacier Pines Cabin", sub: "Entire cabin", dates: "Feb 6 – 11", price: "$500", rating: "4.66" },
  { id: "stay-2-groveland", title: "Groveland, California", sub: "Yosemite National Park", dates: "Oct 23 – 28", price: "$289", rating: "4.91" },
  { id: "stay-3-sf-private", title: "Private room in San Francisco", sub: "Private Room & Balcony", dates: "Oct 23 – 28", price: "$289", rating: "4.91" },
  { id: "stay-4-groveland", title: "Groveland, California", sub: "Yosemite National Park", dates: "Oct 23 – 28", price: "$289", rating: "4.91" },
  { id: "stay-5-sf-private", title: "Private room in San Francisco", sub: "Private Room & Balcony", dates: "Oct 23 – 28", price: "$289", rating: "4.91" },
  { id: "stay-6-groveland", title: "Groveland, California", sub: "Yosemite National Park", dates: "Oct 23 – 28", price: "$289", rating: "4.91" },
  { id: "stay-7-glacier-pines", title: "Glacier Pines Cabin", sub: "Entire cabin", dates: "Feb 6 – 11", price: "$500", rating: "4.66" },
  { id: "stay-8-groveland", title: "Groveland, California", sub: "Yosemite National Park", dates: "Oct 23 – 28", price: "$289", rating: "4.91" },
];

const destinations = [
  { city: "Washington", type: "Apartment rentals" },
  { city: "West Palm Beach", type: "Cottage rentals" },
  { city: "Savannah", type: "Villa rentals" },
  { city: "Manhattan", type: "Vacation rentals" },
  { city: "Kansas City", type: "Apartment rentals" },
  { city: "Destin", type: "House rentals" },
  { city: "Amsterdam", type: "Cabin rentals" },
  { city: "St. Petersburg", type: "Vacation rentals" },
  { city: "Las Vegas", type: "House rentals" },
  { city: "Cartagena", type: "Villa rentals" },
  { city: "Milan", type: "Condo rentals" },
  { city: "Pocono Mountains", type: "Monthly Rentals" },
  { city: "Sacramento", type: "Apartment rentals" },
  { city: "Jersey City", type: "House rentals" },
  { city: "Broken Bow", type: "Cottage rentals" },
  { city: "Osaka", type: "House rentals" },
  { city: "Sarasota", type: "House rentals" },
];

export default function HomePage() {
  return (
    <main className="page-Home">
      {/* 1. Header */}
      <MainNavigation />

      {/* 2. Hero + Search Bar */}
      <section className="home-hero">
        <img className="home-hero__img" src={imageUrl("home-hero")} alt="Featured stay" />
      </section>

      <section className="home-search-bar-wrapper" aria-label="Search stays">
        <ExpandedStaysNavigation
          segments={[
            { label: "Where", placeholder: "Search destinations" },
            { label: "Check-in", placeholder: "Add dates" },
            { label: "Check-out", placeholder: "Add dates" },
            { label: "Who", placeholder: "Add guests" },
          ]}
        />
      </section>

      {/* 3. Category icon bar */}
      <section className="home-cats">
        <div className="home-cats__tabs">
          <button type="button" className="home-cats__tab home-cats__tab--active home-cats__tab--text-only">
            <span>Stays</span>
          </button>
          <button type="button" className="home-cats__tab">
            <svg className="home-cats__icon" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.2857 0.266602V6.08317C23.3451 7.84032 23.9331 9.84089 23.994 11.8912L24 12.2666V22.5523C24 22.9852 23.8371 23.4017 23.5431 23.7189C23.2483 24.0352 22.8454 24.2297 22.4143 24.2623L22.2857 24.2666H1.71429C1.28143 24.2666 0.864857 24.1037 0.547714 23.8089C0.230571 23.5149 0.0368573 23.112 0.00428581 22.6809L0 22.5523V12.2666C0 5.63917 5.37257 0.266602 12 0.266602C15.3583 0.266602 18.3943 1.6466 20.5714 3.86917V0.266602H22.2857ZM12 1.98089C6.40714 1.98089 1.85657 6.44574 1.71771 12.0052L1.71429 12.2666V22.5523H7.71429V13.9809H6V12.2666H18V13.9809H16.2857V22.5523H22.2857V12.2666C22.2857 6.58632 17.6803 1.98089 12 1.98089ZM14.5714 13.9809H9.42857V22.5523H14.5714V13.9809ZM12 7.98089C12.2271 7.98089 12.4457 8.07089 12.606 8.23203C12.7671 8.39232 12.8571 8.61089 12.8571 8.83803C12.8571 9.06517 12.7671 9.28374 12.606 9.44403C12.4457 9.60517 12.2271 9.69517 12 9.69517C11.7729 9.69517 11.5543 9.60517 11.394 9.44403C11.2329 9.28374 11.1429 9.06517 11.1429 8.83803C11.1429 8.61089 11.2329 8.39232 11.394 8.23203C11.5543 8.07089 11.7729 7.98089 12 7.98089Z" fill="#717171"/>
            </svg>
            <span>Dome</span>
          </button>
          <button type="button" className="home-cats__tab home-cats__tab--icon-only">
            <img src={imageUrl("ptype-house")} alt="House" />
          </button>
          <button type="button" className="home-cats__tab home-cats__tab--icon-only">
            <img src={imageUrl("ptype-apartment")} alt="Apartment" />
          </button>
          <button type="button" className="home-cats__tab home-cats__tab--icon-only">
            <img src={imageUrl("ptype-guesthouse")} alt="Guesthouse" />
          </button>
          <button type="button" className="home-cats__tab home-cats__tab--icon-only">
            <svg className="home-cats__icon" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <mask id="stroke0_393_2460" fill="white">
                <path d="M12.2116 23.1624C12.2116 22.0578 13.107 21.1624 14.2116 21.1624H17.9664C19.071 21.1624 19.9664 22.0578 19.9664 23.1624V29.445H12.2116V23.1624Z"/>
              </mask>
              <path d="M19.9664 29.445V23.1624C19.9664 22.0578 19.071 21.1624 17.9664 21.1624H14.2116C13.107 21.1624 12.2116 22.0578 12.2116 23.1624V29.445H19.9664Z" stroke-width="3.5" stroke="#222222" mask="url(#stroke0_393_2460)"/>
              <mask id="stroke1_393_2460" fill="white">
                <path d="M2.1731 3.19604C2.1731 2.64376 2.62081 2.19604 3.1731 2.19604H28.8268C29.3791 2.19604 29.8268 2.64376 29.8268 3.19604V28.8041C29.8268 29.3564 29.3791 29.8041 28.8268 29.8041H3.1731C2.62081 29.8041 2.1731 29.3564 2.1731 28.8041V3.19604Z"/>
              </mask>
              <rect x="2.1731" y="2.19604" width="27.6537" height="27.608" rx="1" stroke-width="3.5" stroke="#222222" mask="url(#stroke1_393_2460)"/>
              <line x1="2.76733" y1="8.86304" x2="12.869" y2="8.86304" stroke-width="1.75" stroke="#222222"/>
              <line x1="18.9362" y1="8.86304" x2="29.0378" y2="8.86304" stroke-width="1.75" stroke="#222222"/>
              <line x1="16.386" y1="5.37632" x2="12.2744" y2="9.08787" stroke-width="1.75" stroke="#222222"/>
              <line x1="19.5071" y1="9.07759" x2="15.2443" y2="5.36217" stroke-width="1.75" stroke="#222222"/>
              <circle cx="8.02582" cy="13.9517" r="1" fill="#222222"/>
              <circle cx="16.0406" cy="13.9517" r="1" fill="#222222"/>
              <circle cx="24.0555" cy="13.9517" r="1" fill="#222222"/>
              <circle cx="24.0555" cy="17.9473" r="1" fill="#222222"/>
              <circle cx="24.0555" cy="21.9429" r="1" fill="#222222"/>
              <circle cx="8.02582" cy="17.9473" r="1" fill="#222222"/>
              <circle cx="8.02582" cy="21.9429" r="1" fill="#222222"/>
            </svg>
          </button>
        </div>
        <div className="home-cats__segmented">
          <button type="button" className="home-cats__seg-btn">Choose dates</button>
          <button type="button" className="home-cats__seg-btn home-cats__seg-btn--active">I'm flexible</button>
        </div>
      </section>

      {/* 4. Listing Cards grid */}
      <section className="home-gallery">
        {stays.map((stay) => (
          <a key={stay.id} className="home-card" href="/listing">
            <div className="home-card__media">
              <img src={imageUrl(stay.id)} alt={stay.title} />
              <button type="button" className="home-card__heart" aria-label="Save" onClick={(e) => e.preventDefault()}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z" fill="#222222" fill-opacity="0.3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
            <div className="home-card__row">
              <strong>{stay.title}</strong>
              <span className="home-card__rating">
                <svg className="home-card__star" viewBox="0 0 24 24" fill="currentColor" width="12" height="12">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                {stay.rating}
              </span>
            </div>
            <div className="home-card__muted">{stay.sub}</div>
            <div className="home-card__muted">{stay.dates}</div>
            <div className="home-card__price"><strong>{stay.price}</strong> night</div>
          </a>
        ))}
      </section>

      {/* 5. Pagination */}
      <nav className="home-pager" aria-label="Pagination">
        <button type="button" className="home-pager__btn home-pager__btn--active">1</button>
        <button type="button" className="home-pager__btn">2</button>
        <button type="button" className="home-pager__btn">3</button>
        <button type="button" className="home-pager__btn">4</button>
        <button type="button" className="home-pager__btn">5</button>
        <button type="button" className="home-pager__btn">6</button>
        <span className="home-pager__ellipsis">
          <span className="home-pager__ellipsis-dot home-pager__ellipsis-dot--white"/>
          <span className="home-pager__ellipsis-dot"/>
          <span className="home-pager__ellipsis-dot"/>
          <span className="home-pager__ellipsis-dot"/>
        </span>
      </nav>

      {/* 6. Inspiration */}
      <section className="home-inspire">
        <h2 className="home-inspire__title">Inspiration for future getaways</h2>
        <div className="home-inspire__tabs">
          <button type="button" className="home-inspire__tab home-inspire__tab--active">Popular</button>
          <button type="button" className="home-inspire__tab">Arts &amp; culture</button>
          <button type="button" className="home-inspire__tab">Beach</button>
          <button type="button" className="home-inspire__tab">Mountains</button>
          <button type="button" className="home-inspire__tab">Outdoors</button>
          <button type="button" className="home-inspire__tab">Things to do</button>
          <button type="button" className="home-inspire__tab">Travel tips &amp; inspiration</button>
          <button type="button" className="home-inspire__tab">Airbnb-friendly apartments</button>
        </div>
        <div className="home-inspire__grid">
          {destinations.map((d, i) => (
            <a key={i} className="home-dest" href="#">
              <span className="home-dest__city">{d.city}</span>
              <span className="home-dest__type">{d.type}</span>
            </a>
          ))}
          <button type="button" className="home-dest home-dest--more">Show more</button>
        </div>
      </section>

      {/* 7. Footer */}
      <footer className="home-footer">
        <section className="home-footer__links">
          <div className="home-footer__col">
            <h3>Support</h3>
            <a href="#">Help Center</a>
            <a href="#">Get help with a safety issue</a>
            <a href="#">AirCover</a>
            <a href="#">Travel insurance</a>
            <a href="#">Anti-discrimination</a>
            <a href="#">Disability support</a>
            <a href="#">Cancellation options</a>
            <a href="#">Report neighborhood concern</a>
          </div>
          <div className="home-footer__col">
            <h3>Hosting</h3>
            <a href="#">Airbnb your home</a>
            <a href="#">Airbnb your hotel</a>
            <a href="#">Airbnb your experience</a>
            <a href="#">Airbnb your service</a>
            <a href="#">AirCover for Hosts</a>
            <a href="#">Earnings Protection</a>
            <a href="#">Hosting resources</a>
            <a href="#">Community Center</a>
            <a href="#">Hosting responsibly</a>
            <a href="#">Airbnb-friendly apartments</a>
            <a href="#">Join a free hosting class</a>
            <a href="#">Find a co-host</a>
            <a href="#">Refer a host</a>
          </div>
          <div className="home-footer__col">
            <h3>Airbnb</h3>
            <a href="#">2026 Summer Release</a>
            <a href="#">Newsroom</a>
            <a href="#">Careers</a>
            <a href="#">Investors</a>
            <a href="#">Gift cards</a>
            <a href="#">Airbnb.org emergency stays</a>
          </div>
        </section>
        <section className="home-footer__bar">
          <div className="home-footer__bar-left">
            © 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices
          </div>
          <div className="home-footer__bar-right">
            <span>English (US)</span>
            <span>₩ KRW</span>
            <span className="home-footer__social" aria-hidden="true">f</span>
            <span className="home-footer__social" aria-hidden="true">𝕏</span>
            <span className="home-footer__social" aria-hidden="true">◎</span>
          </div>
        </section>
      </footer>
    </main>
  );
}
