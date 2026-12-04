import { FaWhatsapp } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";

import "./CardSection.css";
import {
  cardFeatures,
  isExternal,
  liveCardUrl,
  paperVsHaki,
  samplePerson,
  whatsappHref,
} from "../constants";
import { NfcCard, Phone } from "./ui/Objects";
import { CardScreen } from "./ui/Screens";
import Reveal from "./ui/Reveal";

const CardSection = () => {
  const order = whatsappHref("Hi Haki, I'd like a Haki business card.");

  return (
    <section id="card" className="band band--paper card-sec" aria-labelledby="card-title">
      <div className="wrap">
        <Reveal className="card-sec__head">
          <p className="kicker">Haki Card · for professionals</p>
          <h2 id="card-title" className="display h2">
            The last business card you&rsquo;ll ever print.
          </h2>
          <p className="lede">
            One premium NFC card. Tap it on a phone, or let them scan its QR
            code, and your full profile opens with a Save contact button.
          </p>
        </Reveal>

        <div className="card-sec__body">
          <div className="card-sec__visual">
            <div className="card-sec__sticky">
              <div className="card-sec__phone">
                <Phone label={`Sample Haki card page for ${samplePerson.name}`}>
                  <CardScreen person={samplePerson} />
                </Phone>
              </div>
              <div className="card-sec__card">
                <NfcCard person={samplePerson} />
              </div>
            </div>
          </div>

          <div className="card-sec__copy">
            <ul className="card-feats">
              {cardFeatures.map((f, i) => (
                <Reveal as="li" key={f.title} delay={(i % 2) * 0.08}>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </Reveal>
              ))}
            </ul>

            <Reveal className="compare">
              <h3 className="compare__title">Paper card or Haki Card</h3>
              <div className="compare__table" role="table" aria-label="Paper business card compared with Haki Card">
                <div className="compare__row compare__row--head" role="row">
                  <span role="columnheader" />
                  <span role="columnheader">Paper card</span>
                  <span role="columnheader">Haki Card</span>
                </div>
                {paperVsHaki.map((r) => (
                  <div className="compare__row" role="row" key={r.point}>
                    <span role="rowheader">{r.point}</span>
                    <span role="cell" data-l="Paper card">{r.paper}</span>
                    <span role="cell" data-l="Haki Card">{r.haki}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <div className="card-sec__actions">
              <a
                href={order}
                className="hl-btn btn--coral"
                target={isExternal(order) ? "_blank" : undefined}
                rel="noreferrer"
              >
                <FaWhatsapp aria-hidden="true" /> Order your card
              </a>
              {liveCardUrl && (
                <a href={liveCardUrl} className="hl-btn btn--line" target="_blank" rel="noreferrer">
                  See a live card <HiArrowRight aria-hidden="true" />
                </a>
              )}
            </div>
            <p className="sample-note">The name and details on the card shown are a sample.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CardSection;
