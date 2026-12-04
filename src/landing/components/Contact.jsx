import { useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaWhatsapp, FaPhoneAlt, FaRegEnvelope, FaInstagram } from "react-icons/fa";

import "./Contact.css";
import { contactLinks, phoneHref, whatsappHref } from "../constants";
import Reveal from "./ui/Reveal";

const interests = ["Business card", "Restaurant or hotel", "Both"];
const empty = { name: "", phone: "", email: "", interest: interests[0], message: "" };

const Contact = () => {
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.message.trim()) {
      toast.error("Please add your name and a short message.");
      return;
    }
    if (!form.phone.trim() && !form.email.trim()) {
      toast.error("Please add a phone number or email so we can reply.");
      return;
    }

    const serviceId = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      toast.error("The contact form isn't set up yet. Please reach us on WhatsApp or phone.");
      console.error("Missing EmailJS environment variables.");
      return;
    }

    setLoading(true);
    emailjs
      .send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          to_name: "Haki NFC",
          from_email: form.email,
          to_email: "omkarshidruk08@gmail.com",
          message: `${form.message}\n\n---\nInterested in: ${form.interest}\nPhone: ${form.phone || "not given"}`,
        },
        publicKey
      )
      .then(
        () => {
          setLoading(false);
          toast.success("Thanks! We'll get back to you soon.");
          setForm(empty);
        },
        (error) => {
          setLoading(false);
          console.error(error);
          toast.error("Something went wrong. Please try again.");
        }
      );
  };

  const channels = [
    contactLinks.whatsapp && { icon: FaWhatsapp, label: "WhatsApp us", href: whatsappHref("Hi Haki!"), ext: true },
    contactLinks.phone && { icon: FaPhoneAlt, label: contactLinks.phone, href: phoneHref() },
    contactLinks.email && { icon: FaRegEnvelope, label: contactLinks.email, href: `mailto:${contactLinks.email}` },
    contactLinks.instagram && { icon: FaInstagram, label: "Instagram", href: contactLinks.instagram, ext: true },
  ].filter(Boolean);

  return (
    <section id="contact" className="band contact" aria-labelledby="contact-title">
      <div className="wrap contact__grid">
        <Reveal className="contact__intro">
          <h2 id="contact-title" className="display h2">
            Let&rsquo;s make yours.
          </h2>
          <p className="lede">
            Tell us what you need: cards for you or your team, or stands for
            your tables. We&rsquo;ll reply with options and a preview.
          </p>
          {channels.length > 0 && (
            <ul className="contact__channels">
              {channels.map(({ icon: Icon, label, href, ext }) => (
                <li key={label}>
                  <a href={href} target={ext ? "_blank" : undefined} rel="noreferrer">
                    <Icon aria-hidden="true" /> {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Reveal>

        <Reveal as="form" className="contact__form" onSubmit={handleSubmit} noValidate delay={0.1}>
          <fieldset className="contact__interest">
            <legend>I&rsquo;m interested in</legend>
            <div>
              {interests.map((opt) => (
                <label key={opt} className={form.interest === opt ? "is-on" : ""}>
                  <input type="radio" name="interest" value={opt} checked={form.interest === opt} onChange={set} />
                  {opt}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="field">
            <span>Your name</span>
            <input id="contact-name" type="text" name="name" autoComplete="name" value={form.name} onChange={set} />
          </label>
          <div className="field-row">
            <label className="field">
              <span>Phone</span>
              <input id="contact-phone" type="tel" name="phone" autoComplete="tel" inputMode="tel" value={form.phone} onChange={set} />
            </label>
            <label className="field">
              <span>Email</span>
              <input id="contact-email" type="email" name="email" autoComplete="email" value={form.email} onChange={set} />
            </label>
          </div>
          <label className="field">
            <span>Message</span>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              value={form.message}
              onChange={set}
              placeholder="For example: 20 cards for my sales team, or stands for 12 tables."
            />
          </label>

          <button type="submit" className="hl-btn btn--coral contact__submit" disabled={loading}>
            {loading ? "Sending…" : "Send message"}
          </button>
        </Reveal>
      </div>
      <ToastContainer position="bottom-center" autoClose={5000} theme="dark" />
    </section>
  );
};

export default Contact;
