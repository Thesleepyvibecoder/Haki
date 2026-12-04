import { HiArrowRight } from "react-icons/hi";

import "./Hero.css";
import { samplePerson, sampleVenue } from "../constants";
import { NfcCard, Phone, TableStand } from "./ui/Objects";
import { CardScreen, VenueScreen } from "./ui/Screens";

/*
 * Hero: one line on what Haki does, then the two products as two
 * "doors" side by side. Each door shows the physical object and the
 * page it opens, and jumps to that product's section.
 * Nothing here waits for JavaScript to appear: the first screen shows at once.
 */
const Hero = () => (
  <section id="top" className="hl-hero">
    <div className="wrap">
      <div className="hero__head">
        <h1 className="display hero__title">
          Tap once. Your business opens on their phone.
        </h1>
        <p className="lede hero__lede">
          NFC and QR business cards for professionals, and table stands that
          open your menu, orders and bookings for restaurants and hotels. No
          app needed.
        </p>
      </div>

      <div className="hero__doors">
        <a href="#card" className="door door--card">
          <div className="door__scene" aria-hidden="true">
            <span className="door__ring" />
            <div className="door__phone">
              <Phone>
                <CardScreen person={samplePerson} />
              </Phone>
            </div>
            <div className="door__object door__object--card">
              <NfcCard person={samplePerson} />
            </div>
          </div>
          <div className="door__label">
            <span>
              <strong>Haki Card</strong>
              For professionals. Replaces your paper business card.
            </span>
            <HiArrowRight className="door__arrow" aria-hidden="true" />
          </div>
        </a>

        <a href="#venues" className="door door--venue">
          <div className="door__scene" aria-hidden="true">
            <span className="door__ring" />
            <div className="door__object door__object--stand">
              <TableStand venue={sampleVenue} />
            </div>
            <div className="door__phone">
              <Phone>
                <VenueScreen venue={sampleVenue} view="home" />
              </Phone>
            </div>
          </div>
          <div className="door__label">
            <span>
              <strong>Haki Table</strong>
              For restaurants and hotels. Menu, ordering and bookings.
            </span>
            <HiArrowRight className="door__arrow" aria-hidden="true" />
          </div>
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
