/**
 * The closing sections: how it works, FAQ and the footer.
 */
import { HiPlus } from "react-icons/hi";

import "./Closing.css";
import { contactLinks, faqs, navLinks, steps } from "../constants";
import { Wordmark } from "./ui/Objects";
import Reveal from "./ui/Reveal";

export const HowItWorks = () => (
  <section id="how" className="band band--paper how" aria-labelledby="how-title">
    <div className="wrap">
      <Reveal className="how__head">
        <h2 id="how-title" className="display h2">
          From hello to first tap.
        </h2>
        <p className="lede">
          We handle the design, the page and the hardware. You send your
          details and hand out cards or set stands on tables.
        </p>
      </Reveal>

      <ol className="steps">
        {steps.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.08}>
            <span className="steps__n" aria-hidden="true">
              {i + 1}
            </span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export const Faq = () => (
  <section id="faq" className="band faq" aria-labelledby="faq-title">
    <div className="wrap faq__grid">
      <Reveal className="faq__head">
        <h2 id="faq-title" className="display h2">
          Questions, answered.
        </h2>
        <p className="lede">
          Anything else? <a href="#contact">Send us a message</a>.
        </p>
      </Reveal>

      <div className="faq__list">
        {faqs.map((f) => (
          <details key={f.q} className="faq__item">
            <summary>
              {f.q}
              <HiPlus className="faq__icon" aria-hidden="true" />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div>
          <a href="#top" className="footer__brand" aria-label="HAKI Connect, back to top">
            <Wordmark />
          </a>
          <p className="footer__line">Tap-to-open business cards and table pages.</p>
        </div>
        <ul className="footer__links">
          {navLinks.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`}>{n.title}</a>
            </li>
          ))}
          <li>
            <a href="#contact">Contact</a>
          </li>
          {contactLinks.instagram && (
            <li>
              <a href={contactLinks.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
          )}
        </ul>
      </div>
      <p className="wrap footer__legal">© {year} HAKI Connect. Made in India.</p>
    </footer>
  );
};
