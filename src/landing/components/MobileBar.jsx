import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

import "./MobileBar.css";
import { isExternal, phoneHref, whatsappHref } from "../constants";

/** Fixed thumb bar on phones (hidden above 767px). */
const MobileBar = () => {
  const wa = whatsappHref("Hi Haki, I'd like to know more.");
  return (
    <nav className="thumbbar" aria-label="Quick actions">
      <a href={wa} className="thumbbar__item" target={isExternal(wa) ? "_blank" : undefined} rel="noreferrer">
        <FaWhatsapp aria-hidden="true" /> WhatsApp
      </a>
      <a href={phoneHref()} className="thumbbar__item">
        <FaPhoneAlt aria-hidden="true" /> Call
      </a>
      <a href="#contact" className="thumbbar__item thumbbar__item--main">
        Get started
      </a>
    </nav>
  );
};

export default MobileBar;
