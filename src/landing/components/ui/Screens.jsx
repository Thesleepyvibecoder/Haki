/**
 * Phone screen mock-ups of the pages a Haki tap opens:
 * the professional's card page and the venue page (home, menu,
 * table order, room booking). Sizes use cqw so they scale with the phone.
 */
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaRegEnvelope,
  FaMapMarkerAlt,
  FaGlobe,
  FaInstagram,
  FaLinkedinIn,
  FaGoogle,
  FaUserPlus,
  FaStar,
  FaBed,
  FaUtensils,
  FaConciergeBell,
  FaRegClock,
} from "react-icons/fa";
import { sampleMenu, sampleRooms } from "../../constants";
import "./screens.css";

const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;

/* ---------- Business card page ---------- */
export const CardScreen = ({ person }) => (
  <div className="scr scr--card">
    <div className="scr-card__cover" aria-hidden="true">
      <span className="scr-chip">EN</span>
      <span className="scr-chip">Share</span>
    </div>
    <div className="scr-card__avatar" aria-hidden="true">{person.initials}</div>
    <p className="scr-card__co">{person.company}</p>
    <p className="scr-card__name">{person.name}</p>
    <p className="scr-card__role">{person.role}</p>

    <div className="scr-card__actions">
      <span className="scr-btn scr-btn--save">
        <FaUserPlus /> Save contact
      </span>
      <span className="scr-btn scr-btn--call">
        <FaPhoneAlt /> Call
      </span>
      <span className="scr-btn scr-btn--icon scr-btn--wa" aria-label="WhatsApp">
        <FaWhatsapp />
      </span>
      <span className="scr-btn scr-btn--icon" aria-label="Email">
        <FaRegEnvelope />
      </span>
    </div>

    <div className="scr-card__links" aria-hidden="true">
      <FaMapMarkerAlt />
      <FaGlobe />
      <FaInstagram />
      <FaLinkedinIn />
    </div>

    <p className="scr-card__tagline">{person.tagline}</p>

    <div className="scr-panel">
      <p className="scr-panel__title">About</p>
      <p className="scr-panel__text">{person.about}</p>
    </div>
    <div className="scr-tiles" aria-hidden="true">
      <span className="scr-tile scr-tile--a">Living rooms</span>
      <span className="scr-tile scr-tile--b">Shopfronts</span>
    </div>
  </div>
);

/* ---------- Venue page ---------- */
const VenueHead = ({ venue, compact }) => (
  <div className={`scr-venue__head ${compact ? "is-compact" : ""}`}>
    <div className="scr-venue__cover" aria-hidden="true" />
    <p className="scr-venue__kind">{venue.kind}</p>
    <p className="scr-venue__name">{venue.name}</p>
    <p className="scr-venue__place">
      <FaStar className="scr-star" /> 4.7 · {venue.place}
    </p>
  </div>
);

const VenueHome = ({ venue }) => (
  <>
    <VenueHead venue={venue} />
    <div className="scr-grid">
      <span className="scr-grid__item is-main">
        <FaUtensils /> Menu
      </span>
      <span className="scr-grid__item is-main">
        <FaConciergeBell /> Order
      </span>
      <span className="scr-grid__item">
        <FaBed /> Book a room
      </span>
      <span className="scr-grid__item">
        <FaGoogle /> Review us
      </span>
      <span className="scr-grid__item">
        <FaPhoneAlt /> Call
      </span>
      <span className="scr-grid__item">
        <FaWhatsapp /> WhatsApp
      </span>
    </div>
    <div className="scr-panel scr-panel--row">
      <FaRegClock />
      <span>Open today, 8 am to 11 pm</span>
    </div>
    <span className="scr-btn scr-btn--save scr-btn--wide">
      <FaUserPlus /> Save contact
    </span>
  </>
);

const Dot = ({ veg }) => (
  <span className={`scr-dot ${veg ? "is-veg" : "is-nonveg"}`} aria-label={veg ? "Veg" : "Non-veg"} />
);

const VenueMenu = ({ venue, ordering }) => (
  <>
    <VenueHead venue={venue} compact />
    <div className="scr-tabs" aria-hidden="true">
      <span className="is-on">Starters</span>
      <span>Mains</span>
      <span>Drinks</span>
    </div>
    <ul className="scr-menu">
      {sampleMenu.map((item, i) => (
        <li key={item.name}>
          <Dot veg={item.veg} />
          <span className="scr-menu__name">{item.name}</span>
          <span className="scr-menu__price">{rupees(item.price)}</span>
          {ordering && (
            <span className={`scr-qty ${i === 1 || i === 4 ? "is-added" : ""}`}>
              {i === 1 || i === 4 ? "1" : "Add"}
            </span>
          )}
        </li>
      ))}
    </ul>
    {ordering && (
      <span className="scr-btn scr-btn--order scr-btn--wide">
        2 items · {rupees(sampleMenu[1].price + sampleMenu[4].price)} · Send to kitchen
      </span>
    )}
  </>
);

const VenueOrder = ({ venue }) => (
  <>
    <VenueHead venue={venue} compact />
    <div className="scr-order">
      <p className="scr-order__title">Your order · {venue.table}</p>
      <ul className="scr-menu">
        {[sampleMenu[1], sampleMenu[4]].map((item) => (
          <li key={item.name}>
            <Dot veg={item.veg} />
            <span className="scr-menu__name">1 × {item.name}</span>
            <span className="scr-menu__price">{rupees(item.price)}</span>
          </li>
        ))}
      </ul>
      <p className="scr-order__total">
        <span>Total</span>
        <span>{rupees(sampleMenu[1].price + sampleMenu[4].price)}</span>
      </p>
      <div className="scr-order__status">
        <span className="scr-order__pulse" aria-hidden="true" />
        Order received by the kitchen
      </div>
    </div>
  </>
);

const VenueBook = ({ venue }) => (
  <>
    <VenueHead venue={venue} compact />
    <div className="scr-dates" aria-hidden="true">
      <span>
        <small>Check in</small>Fri, 18 Dec
      </span>
      <span>
        <small>Check out</small>Sun, 20 Dec
      </span>
    </div>
    <ul className="scr-rooms">
      {sampleRooms.map((r, i) => (
        <li key={r.name} className={i === 1 ? "is-picked" : ""}>
          <span className="scr-rooms__img" aria-hidden="true" />
          <span className="scr-rooms__name">{r.name}</span>
          <span className="scr-rooms__detail">{r.detail}</span>
          <span className="scr-rooms__price">{rupees(r.price)} / night</span>
        </li>
      ))}
    </ul>
    <span className="scr-btn scr-btn--order scr-btn--wide">Request booking</span>
  </>
);

export const VenueScreen = ({ venue, view = "home" }) => (
  <div className="scr scr--venue">
    {view === "home" && <VenueHome venue={venue} />}
    {view === "menu" && <VenueMenu venue={venue} />}
    {view === "order" && <VenueOrder venue={venue} />}
    {view === "orderMenu" && <VenueMenu venue={venue} ordering />}
    {view === "book" && <VenueBook venue={venue} />}
  </div>
);
