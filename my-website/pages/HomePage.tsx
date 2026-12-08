// ds-page-plan: docs/plans/pages/Airbnb.md 5844e247ec66042f3255740f94dd4b1b46d1c9eb7126b3f467c3bea9a487e097
import { useState } from "react";
import { imageUrl } from "@/assets/images";
import "./HomePage.css";
import "./figma-match.css";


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
              <button type="button" className="ck-card__heart" aria-label="Save" onClick={(e) => e.preventDefault()}><img src={imageUrl("save-heart")} alt="" /></button>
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
      <div className="ck-footer">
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
        <div className="ck-inspire__grid"><a key="d0" className="ck-dest" href="#"><span className="ck-dest__city">Washington</span><span className="ck-dest__type">Apartment rentals</span></a><a key="d1" className="ck-dest" href="#"><span className="ck-dest__city">West Palm Beach</span><span className="ck-dest__type">Cottage rentals</span></a><a key="d2" className="ck-dest" href="#"><span className="ck-dest__city">Savannah</span><span className="ck-dest__type">Villa rentals</span></a><a key="d3" className="ck-dest" href="#"><span className="ck-dest__city">Manhattan</span><span className="ck-dest__type">Vacation rentals</span></a><a key="d4" className="ck-dest" href="#"><span className="ck-dest__city">Kansas City</span><span className="ck-dest__type">Apartment rentals</span></a><a key="d5" className="ck-dest" href="#"><span className="ck-dest__city">Destin</span><span className="ck-dest__type">House rentals</span></a><a key="d6" className="ck-dest" href="#"><span className="ck-dest__city">Amsterdam</span><span className="ck-dest__type">Cabin rentals</span></a><a key="d7" className="ck-dest" href="#"><span className="ck-dest__city">St. Petersburg</span><span className="ck-dest__type">Vacation rentals</span></a><a key="d8" className="ck-dest" href="#"><span className="ck-dest__city">Las Vegas</span><span className="ck-dest__type">House rentals</span></a><a key="d9" className="ck-dest" href="#"><span className="ck-dest__city">Cartagena</span><span className="ck-dest__type">Villa rentals</span></a><a key="d10" className="ck-dest" href="#"><span className="ck-dest__city">Milan</span><span className="ck-dest__type">Condo rentals</span></a><a key="d11" className="ck-dest" href="#"><span className="ck-dest__city">Pocono Mountains</span><span className="ck-dest__type">Monthly Rentals</span></a><a key="d12" className="ck-dest" href="#"><span className="ck-dest__city">Sacramento</span><span className="ck-dest__type">Apartment rentals</span></a><a key="d13" className="ck-dest" href="#"><span className="ck-dest__city">Jersey City</span><span className="ck-dest__type">House rentals</span></a><a key="d14" className="ck-dest" href="#"><span className="ck-dest__city">Broken Bow</span><span className="ck-dest__type">Cottage rentals</span></a><a key="d15" className="ck-dest" href="#"><span className="ck-dest__city">Osaka</span><span className="ck-dest__type">House rentals</span></a><a key="d16" className="ck-dest" href="#"><span className="ck-dest__city">Sarasota</span><span className="ck-dest__type">House rentals</span></a><button type="button" className="ck-dest ck-dest--more">Show more</button></div>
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
      </section></div>
    </main>
  );
}
