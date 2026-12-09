import { useState } from "react";
import { imageUrl } from "@/assets/images";
import { MainNavigation } from "@/components/Navigation/Navigation";
import { Card } from "@/components/Card/Card";
import { Accordion } from "@/components/Accordion/Accordion";
import "./BookingConfirmationPage.css";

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

export default function BookingConfirmationPage() {
  const [activeTab, setActiveTab] = useState("Popular");

  return (
    <main className="page-booking">
      {/* 1. Header */}
      <MainNavigation />

      {/* 2. Two-Column Main Content — Figma Dev Mode specs */}
      <div className="booking-container">
        <section className="booking-content">
          {/* LEFT column: Reservation summary card — 477×509 */}
          <div className="booking-left">
            <Card
              variant="reservation-confirmation"
              image={imageUrl("booking-thumb")}
              subtitle="Entire cabin"
              title="Glacier Pines Cabin (New Hot Tub Installed!)"
              rating="4.66"
              reviewCount="110"
              price="$500"
              discount="-$300"
              cleaningFee="$200"
              serviceFee="$0"
              total="$2,400"
            />
          </div>

          {/* RIGHT column: What is AirCover? + links */}
          <aside className="booking-right">
            <Accordion
              items={[
                {
                  id: "aircover",
                  title: "What is AirCover?",
                  content: (
                    <p>
                      AirCover is comprehensive protection included for free with every booking. It
                      includes protection from Host cancellations, listing inaccuracies, and other
                      issues like trouble checking in, as well as a 24-hour safety line.
                    </p>
                  ),
                },
              ]}
              defaultOpen={["aircover"]}
            />

            <a href="#" className="booking-link">
              Learn more about how AirCover protects your booking
            </a>

            <hr className="booking-divider" />

            <a href="#" className="booking-tos">
              Terms of Service
            </a>
          </aside>
        </section>
      </div>

      {/* 3. Inspiration for future getaways */}
      <section className="booking-inspire">
        <h2 className="booking-inspire__title">Inspiration for future getaways</h2>
        <div className="booking-inspire__tabs">
          {inspirationTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`booking-inspire__tab ${
                activeTab === tab ? "booking-inspire__tab--active" : ""
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="booking-inspire__grid">
          {destinations.map((d) => (
            <a key={d.city} className="booking-dest" href="#">
              <span className="booking-dest__city">{d.city}</span>
              <span className="booking-dest__type">{d.type}</span>
            </a>
          ))}
          <button type="button" className="booking-dest booking-dest--more">
            Show more
          </button>
        </div>
      </section>

      {/* 4. Footer */}
      <footer className="booking-footer">
        <section className="booking-footer__links">
          <div className="booking-footer__col">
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
          <div className="booking-footer__col">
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
          <div className="booking-footer__col">
            <h3>Airbnb</h3>
            <a href="#">2026 Summer Release</a>
            <a href="#">Newsroom</a>
            <a href="#">Careers</a>
            <a href="#">Investors</a>
            <a href="#">Gift cards</a>
            <a href="#">Airbnb.org emergency stays</a>
          </div>
        </section>
        <section className="booking-footer__bar">
          <div className="booking-footer__bar-left">
            © 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices
          </div>
          <div className="booking-footer__bar-right">
            <span>English (US)</span>
            <span>₩ KRW</span>
            <span className="booking-footer__social" aria-hidden="true">
              f
            </span>
            <span className="booking-footer__social" aria-hidden="true">
              𝕏
            </span>
            <span className="booking-footer__social" aria-hidden="true">
              ◎
            </span>
          </div>
        </section>
      </footer>
    </main>
  );
}
