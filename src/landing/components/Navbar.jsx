import { useEffect, useState } from "react";
import { HiOutlineMenuAlt4, HiX } from "react-icons/hi";

import "./Navbar.css";
import { navLinks } from "../constants";
import { Wordmark } from "./ui/Objects";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      let current = "";
      for (const nav of navLinks) {
        const el = document.getElementById(nav.id);
        if (el && y >= el.getBoundingClientRect().top + y - 140) current = nav.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled || open ? "is-solid" : ""}`}>
      <nav className="nav__inner" aria-label="Main">
        <a href="#top" className="nav__brand" onClick={close} aria-label="HAKI Connect, back to top">
          <Wordmark />
        </a>

        <ul className="nav__links">
          {navLinks.map((nav) => (
            <li key={nav.id}>
              <a
                href={`#${nav.id}`}
                className={active === nav.id ? "is-active" : ""}
                aria-current={active === nav.id ? "true" : undefined}
              >
                {nav.title}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="hl-btn btn--coral nav__cta">
          Get started
        </a>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <HiX /> : <HiOutlineMenuAlt4 />}
        </button>
      </nav>

      <div id="nav-menu" className={`nav__menu ${open ? "is-open" : ""}`}>
        <ul>
          {navLinks.map((nav) => (
            <li key={nav.id}>
              <a href={`#${nav.id}`} onClick={close}>
                {nav.title}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="hl-btn btn--coral" onClick={close}>
          Get started
        </a>
      </div>
    </header>
  );
};

export default Navbar;
