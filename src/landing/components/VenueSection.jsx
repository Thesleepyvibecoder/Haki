import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { HiCheck } from "react-icons/hi";

import "./VenueSection.css";
import { isExternal, sampleVenue, venueFeatures, whatsappHref } from "../constants";
import { Phone, TableStand } from "./ui/Objects";
import { VenueScreen } from "./ui/Screens";
import Reveal from "./ui/Reveal";

// Which phone screen each feature shows.
const viewFor = { connect: "home", menu: "menu", order: "orderMenu", book: "book" };

const plans = [
  {
    name: "Menu & connect",
    text: "For restaurants, cafés and hotels that want guests to find everything with a tap.",
    items: [
      "Digital menu with photos, prices and veg marks",
      "Google review, call, WhatsApp and save contact",
      "Room booking requests for hotels and stays",
      "QR + NFC stand for every table",
    ],
  },
  {
    name: "Menu + table ordering",
    text: "Everything in Menu & connect, plus guests order from their seat.",
    items: [
      "Guests add dishes and send the order",
      "Every order arrives with its table number",
      "Fewer trips to take orders at busy times",
      "Switch it on when you're ready",
    ],
    featured: true,
  },
];

const VenueSection = () => {
  const reduce = useReducedMotion();
  const [active, setActive] = useState("menu");
  const [view, setView] = useState(viewFor.menu);

  const choose = (id) => {
    setActive(id);
    setView(viewFor[id]);
  };

  // After showing the order being built, show it arriving at the kitchen.
  useEffect(() => {
    if (view !== "orderMenu" || reduce) return undefined;
    const t = setTimeout(() => setView("order"), 2200);
    return () => clearTimeout(t);
  }, [view, reduce]);

  const onKeyDown = (e) => {
    const ids = venueFeatures.map((f) => f.id);
    const i = ids.indexOf(active);
    let next = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = ids[(i + 1) % ids.length];
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = ids[(i - 1 + ids.length) % ids.length];
    if (next) {
      e.preventDefault();
      choose(next);
      document.getElementById(`vtab-${next}`)?.focus();
    }
  };

  const ask = whatsappHref("Hi Haki, I'd like Haki Table for my restaurant / hotel.");

  return (
    <section id="venues" className="band venue-sec" aria-labelledby="venue-title">
      <div className="wrap">
        <Reveal className="venue-sec__head">
          <p className="kicker">Haki Table · for restaurants &amp; hotels</p>
          <h2 id="venue-title" className="display h2">
            Every table opens your menu, orders and bookings.
          </h2>
          <p className="lede">
            A QR + NFC stand on each table. Guests tap or scan, and your venue
            page opens: the menu, ordering, room booking, reviews and every way
            to reach you.
          </p>
        </Reveal>

        <div className="venue-sec__body">
          <div className="vtabs" role="tablist" aria-label="What guests can do" aria-orientation="vertical" onKeyDown={onKeyDown}>
            {venueFeatures.map((f) => (
              <button
                key={f.id}
                id={`vtab-${f.id}`}
                type="button"
                role="tab"
                aria-selected={active === f.id}
                aria-controls="venue-phone"
                tabIndex={active === f.id ? 0 : -1}
                className={`vtab ${active === f.id ? "is-active" : ""}`}
                onClick={() => choose(f.id)}
              >
                <span className="vtab__title">
                  {f.title}
                  {f.addon && <span className="vtab__badge">Add-on</span>}
                </span>
                <span className="vtab__text">{f.text}</span>
              </button>
            ))}
            <p className="vtabs__note">{venueFeatures.find((f) => f.id === active).text}</p>
          </div>

          <div className="venue-stage">
            <div className="venue-stage__stand">
              <TableStand venue={sampleVenue} />
            </div>
            <div id="venue-phone" className="venue-stage__phone" role="tabpanel" aria-labelledby={`vtab-${active}`}>
              <Phone label={`Sample venue page for ${sampleVenue.name}`}>
                <AnimatePresence initial={false} mode="sync">
                  <motion.div
                    key={view}
                    style={{ position: "absolute", inset: 0 }}
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <VenueScreen venue={sampleVenue} view={view} />
                  </motion.div>
                </AnimatePresence>
              </Phone>
            </div>
          </div>
        </div>

        <div className="plans">
          {plans.map((p, i) => (
            <Reveal key={p.name} className={`plan ${p.featured ? "plan--featured" : ""}`} delay={i * 0.1}>
              <h3 className="plan__name">{p.name}</h3>
              <p className="plan__text">{p.text}</p>
              <ul>
                {p.items.map((it) => (
                  <li key={it}>
                    <HiCheck aria-hidden="true" /> {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="venue-sec__actions">
          <a href={ask} className="hl-btn btn--coral" target={isExternal(ask) ? "_blank" : undefined} rel="noreferrer">
            <FaWhatsapp aria-hidden="true" /> Set up my venue
          </a>
          <p className="sample-note">The venue, menu and prices shown are a sample.</p>
        </div>
      </div>
    </section>
  );
};

export default VenueSection;
