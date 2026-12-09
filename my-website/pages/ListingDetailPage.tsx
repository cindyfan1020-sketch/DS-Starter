import { useState } from "react";
import { imageUrl } from "@/assets/images";
import { MainNavigation } from "@/components/Navigation/Navigation";
import { Card } from "@/components/Card/Card";
import { Button } from "@/components/Button/Button";
import { Accordion } from "@/components/Accordion/Accordion";
import "./ListingDetailPage.css";

const ratingItems = [
  { label: "Cleanliness", rating: 4.8 },
  { label: "Accuracy", rating: 4.8 },
  { label: "Communication", rating: 4.8 },
  { label: "Location", rating: 4.8 },
  { label: "Check-in", rating: 4.8 },
  { label: "Value", rating: 4.8 },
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

const inspirationTabs = [
  "Popular",
  "Arts & culture",
  "Beach",
  "Mountains",
  "Outdoors",
  "Things to do",
  "Travel tips & inspiration",
  "Airbnb-friendly apartments",
];

export default function ListingDetailPage() {
  const [activeTab, setActiveTab] = useState("Popular");

  const handleReserve = () => {
    window.location.href = "/booking";
  };

  return (
    <main className="page-listing">
      {/* 1. Header — reuse signed MainNavigation */}
      <MainNavigation />

      {/* 2. Hero image */}
      <section className="listing-hero">
        <img src={imageUrl("listing-hero")} alt="Glacier Pines Cabin exterior" className="listing-hero__img" />
      </section>

      {/* 3. Two-column body */}
      <section className="listing-body">
        {/* Left column */}
        <div className="listing-main">
          {/* Sleep Cards */}
          <div className="listing-sleep-cards">
            <div className="listing-sleep-card">
              <img src={imageUrl("sleep-bedroom-1")} alt="Bedroom 1" className="listing-sleep-card__img" />
              <div className="listing-sleep-card__caption">
                <strong>Bedroom 1</strong>
                <span>1 queen bed</span>
              </div>
            </div>
            <div className="listing-sleep-card">
              <img src={imageUrl("sleep-bedroom-2")} alt="Bedroom 2" className="listing-sleep-card__img" />
              <div className="listing-sleep-card__caption">
                <strong>Bedroom 2</strong>
                <span>1 single bed</span>
              </div>
            </div>
            <div className="listing-sleep-card">
              <img src={imageUrl("sleep-living-room")} alt="Living room" className="listing-sleep-card__img" />
              <div className="listing-sleep-card__caption">
                <strong>Living room</strong>
                <span>1 living room</span>
              </div>
            </div>
          </div>

          {/* Property highlight callout */}
          <div className="listing-rare">
            <p className="listing-rare__text">
              <strong>This is a rare find.</strong> Hope's place on Airbnb is usually fully booked.
            </p>
            <span className="listing-rare__icon" aria-hidden="true">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.99946 3.07812L3.97656 10.6524L16.1299 26.2217L28.0377 10.6524L21.8932 3.07812H9.99946Z" fill="#F6D7DF" />
                <mask id="stroke0_549_1222" fill="white">
                  <path d="M16.0083 30.8906L0.633215 10.2952L31.375 10.2952L16.0083 30.8906Z" />
                </mask>
                <path d="M16.0083 30.8906L0.633214 10.2952L31.375 10.2952L16.0083 30.8906Z" strokeWidth="2.38321" stroke="#D03660" mask="url(#stroke0_549_1222)" />
                <path d="M1.01562 10.6317L9.19593 1.10156H22.4738L30.9985 10.6357" strokeWidth="1.1916" stroke="#D03660" />
                <path d="M9.34375 1.28906L16.0144 30.0481L22.6713 1.28906" strokeWidth="1.1916" stroke="#D03660" />
              </svg>
            </span>
          </div>

          {/* Small sleep cards row */}
          <div className="listing-beds">
            <div className="listing-bed-card">
              <span className="listing-bed-card__icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <line x1="1.47693" y1="20.8291" x2="1.47693" y2="13.8291" strokeWidth="1.5" stroke="#222222" />
                  <path d="M2.81045 9.96928L2.07349 9.83008L0.75031 13.829L1.48728 13.9682L2.22425 14.1074L3.54742 10.1085L2.81045 9.96928Z" fill="#222222" />
                  <path d="M21.1895 9.96928L21.9265 9.83008L23.2497 13.829L22.5127 13.9682L21.7758 14.1074L20.4526 10.1085L21.1895 9.96928Z" fill="#222222" />
                  <line x1="22.5" y1="20.8301" x2="22.5" y2="13.8301" strokeWidth="1.5" stroke="#222222" />
                  <line x1="23.25" y1="14.5801" x2="0.74997" y2="14.5801" strokeWidth="1.5" stroke="#222222" />
                  <line x1="23.25" y1="18.5801" x2="0.74997" y2="18.5801" strokeWidth="1.5" stroke="#222222" />
                  <mask id="stroke0_630_1989" fill="white">
                    <path d="M2.07361 4.16943C2.07361 3.61715 2.52132 3.16943 3.07361 3.16943H20.9266C21.4789 3.16943 21.9266 3.61715 21.9266 4.16943V11.5026H2.07361V4.16943Z" />
                  </mask>
                  <path d="M21.9266 11.5026V4.16943C21.9266 3.61715 21.4789 3.16943 20.9266 3.16943H3.07361C2.52132 3.16943 2.07361 3.61715 2.07361 4.16943V11.5026H21.9266Z" strokeWidth="3" stroke="#222222" mask="url(#stroke0_630_1989)" />
                  <mask id="stroke1_630_1989" fill="white">
                    <path d="M5.07068 6.7749C5.07068 6.22262 5.51839 5.7749 6.07068 5.7749H17.7324C18.2846 5.7749 18.7324 6.22262 18.7324 6.7749V10.8301H5.07068V6.7749Z" />
                  </mask>
                  <path d="M3.57068 6.7749C3.57068 5.39419 4.68997 4.2749 6.07068 4.2749H17.7324C19.1131 4.2749 20.2324 5.39419 20.2324 6.7749L17.2324 7.2749H6.57068L3.57068 6.7749ZM18.7324 10.8301H5.07068H18.7324ZM3.57068 10.8301V6.7749C3.57068 5.39419 4.68997 4.2749 6.07068 4.2749L6.57068 7.2749V10.8301H3.57068ZM17.7324 4.2749C19.1131 4.2749 20.2324 5.39419 20.2324 6.7749V10.8301H17.2324V7.2749L17.7324 4.2749Z" fill="#222222" mask="url(#stroke1_630_1989)" />
                  <line x1="11.9496" y1="10.376" x2="11.9496" y2="6.50284" strokeWidth="1.5" stroke="#222222" />
                </svg>
              </span>
              <strong>Bedroom 1</strong>
              <span>1 queen bed</span>
            </div>
            <div className="listing-bed-card">
              <span className="listing-bed-card__icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <line x1="4.25781" y1="21.5" x2="4.25781" y2="14.5" strokeWidth="1.5" stroke="#222222" />
                  <line x1="5.22761" y1="10.6819" x2="4.22761" y2="14.6819" strokeWidth="1.5" stroke="#222222" />
                  <line x1="18.7724" y1="10.6819" x2="19.7724" y2="14.6819" strokeWidth="1.5" stroke="#222222" />
                  <line x1="19.75" y1="21.5" x2="19.75" y2="14.5" strokeWidth="1.5" stroke="#222222" />
                  <line x1="20.5" y1="15.25" x2="3.5" y2="15.25" strokeWidth="1.5" stroke="#222222" />
                  <line x1="20.5" y1="19.25" x2="3.5" y2="19.25" strokeWidth="1.5" stroke="#222222" />
                  <mask id="stroke0_239_3629" fill="white">
                    <path d="M4.5 4.5C4.5 3.39543 5.39543 2.5 6.5 2.5H17.5C18.6046 2.5 19.5 3.39543 19.5 4.5V11.5H4.5V4.5Z" />
                  </mask>
                  <path d="M19.5 11.5V4.5C19.5 3.39543 18.6046 2.5 17.5 2.5H6.5C5.39543 2.5 4.5 3.39543 4.5 4.5V11.5H19.5Z" strokeWidth="3" stroke="#222222" mask="url(#stroke0_239_3629)" />
                  <mask id="stroke1_239_3629" fill="white">
                    <path d="M8.5 7C8.5 6.17157 9.17157 5.5 10 5.5H14C14.8284 5.5 15.5 6.17157 15.5 7V11.5H8.5V7Z" />
                  </mask>
                  <path d="M7 7C7 5.34315 8.34315 4 10 4H14C15.6569 4 17 5.34315 17 7H14H10H7ZM15.5 11.5H8.5H15.5ZM7 11.5V7C7 5.34315 8.34315 4 10 4V7V11.5H7ZM14 4C15.6569 4 17 5.34315 17 7V11.5H14V7V4Z" fill="#222222" mask="url(#stroke1_239_3629)" />
                </svg>
              </span>
              <strong>Bedroom 2</strong>
              <span>1 single bed</span>
            </div>
            <div className="listing-bed-card">
              <span className="listing-bed-card__icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <line x1="5.39356" y1="9.74947" x2="2.81946" y2="13.8621" strokeWidth="1.5" stroke="#222222" />
                  <line x1="18.6851" y1="10.0193" x2="21.2278" y2="13.805" strokeWidth="1.5" stroke="#222222" />
                  <mask id="stroke0_239_3631" fill="white">
                    <path d="M8.14844 7.51562C8.14844 6.6872 8.82001 6.01562 9.64844 6.01562H14.2706C15.0991 6.01562 15.7706 6.6872 15.7706 7.51562V11.2464H8.14844V7.51562Z" />
                  </mask>
                  <path d="M6.64844 7.51562C6.64844 5.85877 7.99158 4.51562 9.64844 4.51562H14.2706C15.9275 4.51562 17.2706 5.85877 17.2706 7.51562H14.2706H9.64844H6.64844ZM15.7706 11.2464H8.14844H15.7706ZM6.64844 11.2464V7.51562C6.64844 5.85877 7.99158 4.51562 9.64844 4.51562V7.51562V11.2464H6.64844ZM14.2706 4.51562C15.9275 4.51562 17.2706 5.85877 17.2706 7.51562V11.2464H14.2706V7.51562V4.51562Z" fill="#222222" mask="url(#stroke0_239_3631)" />
                  <mask id="stroke1_239_3631" fill="white">
                    <path d="M4.48438 4.60937C4.48438 4.05709 4.93209 3.60938 5.48438 3.60938H18.4844C19.0367 3.60938 19.4844 4.05709 19.4844 4.60938V11.2425H4.48438V4.60937Z" />
                  </mask>
                  <path d="M19.4844 11.2425V4.60937C19.4844 4.05709 19.0367 3.60938 18.4844 3.60938H5.48438C4.93209 3.60938 4.48438 4.05709 4.48438 4.60937V11.2425H19.4844Z" strokeWidth="3" stroke="#222222" mask="url(#stroke1_239_3631)" />
                  <line x1="2.1875" y1="14.5312" x2="21.2624" y2="14.5312" strokeWidth="1.5" stroke="#222222" />
                  <path d="M5.94156 5.98438H4.07812C2.69741 5.98438 1.57812 7.10366 1.57812 8.48438V21.8818H22.3955V8.48438C22.3955 7.10366 21.2762 5.98438 19.8955 5.98438H18.0588V7.48438H19.8955C20.4478 7.48438 20.8955 7.93209 20.8955 8.48438V20.3818H3.07812V8.48438C3.07812 7.9667 3.47146 7.54059 3.97559 7.48926L4.07812 7.48438H5.94156V5.98438Z" fillRule="evenodd" clipRule="evenodd" fill="#222222" />
                </svg>
              </span>
              <strong>Bedroom 3</strong>
              <span>1 living room</span>
            </div>
          </div>

          {/* What is AirCover? — signed Accordion */}
          <div className="listing-accordion-wrap">
            <Accordion
              items={[
                {
                  id: "aircover",
                  title: "What is AirCover?",
                  content: (
                    <p>
                      AirCover is comprehensive protection included for free with every booking. It includes protection from Host cancellations, listing inaccuracies, and other issues like trouble checking in, as well as a 24-hour safety line.
                    </p>
                  ),
                },
              ]}
            />
          </div>

          {/* Show more */}
          <button type="button" className="listing-show-more">
            Show more &rsaquo;
          </button>

          {/* Reviews section */}
          <div className="listing-reviews">
            {/* Rating bars */}
            <div className="listing-rating-scale">
              {ratingItems.map((item) => (
                <div key={item.label} className="listing-rating-row">
                  <span className="listing-rating-row__label">{item.label}</span>
                  <div className="listing-rating-row__bar">
                    <div
                      className="listing-rating-row__fill"
                      style={{ width: `${(item.rating / 5) * 100}%` }}
                    />
                  </div>
                  <span className="listing-rating-row__score">{item.rating.toFixed(1)}</span>
                </div>
              ))}
            </div>

            {/* Single review */}
            <div className="listing-review">
              <div className="listing-review__head">
                <img
                  src={imageUrl("host-avatar")}
                  alt=""
                  className="listing-review__avatar"
                />
                <div>
                  <strong>Hanna</strong>
                  <span>January 2023</span>
                </div>
              </div>
              <p className="listing-review__body">
                We had a delightful stay! We loved soaking in the tub, hiking in the area, tasting in Truckee.
              </p>
            </div>
          </div>
        </div>

        {/* Right column — signed Card (reservation variant) */}
        <aside className="listing-sidebar">
          <Card
            variant="reservation"
            price="$500"
            discountedPrice="$440"
            rating="4.09"
            reviewCount="337"
            checkIn="2/6/2023"
            checkOut="2/11/2023"
            guests="1 guest"
            discount="-$300"
            cleaningFee="$200"
            serviceFee="$0"
            total="$2,400"
            onReserve={handleReserve}
          />
        </aside>
      </section>

      {/* 5. Message the host */}
      <section className="listing-message">
        <h3>Message the host</h3>
        <textarea placeholder="Optional placeholder text" rows={5} />
      </section>

      {/* 6. Inspiration for future getaways */}
      <section className="listing-inspire">
        <h2 className="listing-inspire__title">Inspiration for future getaways</h2>
        <div className="listing-inspire__tabs">
          {inspirationTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`listing-inspire__tab${activeTab === tab ? " listing-inspire__tab--active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="listing-inspire__grid">
          {destinations.map((d) => (
            <a key={d.city} className="listing-dest" href="#">
              <span className="listing-dest__city">{d.city}</span>
              <span className="listing-dest__type">{d.type}</span>
            </a>
          ))}
          <button type="button" className="listing-dest listing-dest--more">
            Show more
          </button>
        </div>
      </section>

      {/* 7. Footer */}
      <footer className="listing-footer">
        <section className="listing-footer__links">
          <div className="listing-footer__col">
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
          <div className="listing-footer__col">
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
          <div className="listing-footer__col">
            <h3>Airbnb</h3>
            <a href="#">2026 Summer Release</a>
            <a href="#">Newsroom</a>
            <a href="#">Careers</a>
            <a href="#">Investors</a>
            <a href="#">Gift cards</a>
            <a href="#">Airbnb.org emergency stays</a>
          </div>
        </section>
        <section className="listing-footer__bar">
          <div className="listing-footer__bar-left">
            &copy; 2026 Airbnb, Inc. &middot; Privacy &middot; Terms &middot; Your Privacy Choices
          </div>
          <div className="listing-footer__bar-right">
            <span>English (US)</span>
            <span>&#8361; KRW</span>
            <span className="listing-footer__social" aria-hidden="true">f</span>
            <span className="listing-footer__social" aria-hidden="true">&#120143;</span>
            <span className="listing-footer__social" aria-hidden="true">&#9678;</span>
          </div>
        </section>
      </footer>
    </main>
  );
}
