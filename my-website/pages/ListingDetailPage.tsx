// ds-page-plan: docs/plans/pages/Airbnb.md 5844e247ec66042f3255740f94dd4b1b46d1c9eb7126b3f467c3bea9a487e097
import { useState } from "react";
import { imageUrl } from "@/assets/images";
import "./ListingDetailPage.css";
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
            <div className="ck-bed-card"><span className="ck-bed-card__icon" aria-hidden="true"></span><strong>Bedroom 1</strong><span>1 queen bed</span></div>
            <div className="ck-bed-card"><span className="ck-bed-card__icon" aria-hidden="true"></span><strong>Bedroom 2</strong><span>1 single bed</span></div>
            <div className="ck-bed-card"><span className="ck-bed-card__icon" aria-hidden="true"></span><strong>Bedroom 3</strong><span>1 sofa bed</span></div>
          </div>
          <details className="ck-acc">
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
            <div><span>Long stay discount</span><span className="is-discount">-$300</span></div>
            <div><span>Cleaning fee</span><span>$200</span></div>
            <div><span>Service fee</span><span>$0</span></div>
            <div className="is-total"><span>Total before taxes</span><span>$2,400</span></div>
          </div>
        </aside>
      </section>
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
