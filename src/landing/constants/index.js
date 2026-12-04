/*
 * All site copy and settings in one place.
 * Values marked SAMPLE are made-up demo content for the phone mock-ups.
 */

export const navLinks = [
  { id: "card", title: "Business card" },
  { id: "venues", title: "Restaurants & hotels" },
  { id: "how", title: "How it works" },
  { id: "faq", title: "FAQ" },
];

/*
 * Direct contact channels. Leave a value empty and every button that
 * uses it falls back to the contact form, so nothing links to a dead number.
 * whatsapp: international format, digits only, e.g. "919800000000".
 */
export const contactLinks = {
  whatsapp: "918010677844",
  phone: "+91 80106 77844",
  email: "",
  instagram: "https://www.instagram.com/haki.connect/",
};

/* Optional: a public Haki card visitors can open, e.g. a customer's page
   shared with their permission. Leave empty to hide the link. */
export const liveCardUrl = "";

export const whatsappHref = (message = "") =>
  contactLinks.whatsapp
    ? `https://wa.me/${contactLinks.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`
    : "#contact";

export const phoneHref = () =>
  contactLinks.phone ? `tel:${contactLinks.phone.replace(/\s+/g, "")}` : "#contact";

export const isExternal = (href) => href.startsWith("http");

/* ---------- Business card ---------- */

/* SAMPLE person shown on the card mock-ups. */
export const samplePerson = {
  initials: "AM",
  name: "Aarav Mehta",
  company: "Mehta Interiors",
  role: "Interior designer, residential & retail",
  tagline: "Spaces that work as good as they look.",
  about:
    "Designing homes and shopfronts across Pune for twelve years, from first sketch to final handover.",
};

export const cardFeatures = [
  {
    title: "Saved in one tap",
    text: "Save contact adds your name, number, email and company straight to their phone. Nothing to type.",
  },
  {
    title: "Every way to reach you",
    text: "Call, WhatsApp, email, directions, website and your socials, each one tap away.",
  },
  {
    title: "Show your work",
    text: "A collection and catalogue section for products, projects or services, with photos.",
  },
  {
    title: "Hours and location",
    text: "Opening hours and a map link, so people know when and where to find you.",
  },
  {
    title: "English, मराठी, हिन्दी",
    text: "Visitors switch the page language themselves.",
  },
  {
    title: "Share it anywhere",
    text: "Built-in share button and QR code, so your card also works over chat and on screens.",
  },
];

export const paperVsHaki = [
  { point: "Runs out", paper: "Reprint when the box is empty", haki: "One card, tapped again and again" },
  { point: "Details change", paper: "Old cards are wrong forever", haki: "Your page is updated, the card stays" },
  { point: "Saving your number", paper: "They type it in, or lose the card", haki: "Save contact in one tap" },
  { point: "What it can show", paper: "A name and a number", haki: "Links, photos, catalogue, hours, map" },
];

/* ---------- Restaurants & hotels ---------- */

/* SAMPLE venue shown on the table mock-ups. */
export const sampleVenue = {
  name: "The Banyan House",
  place: "Lonavala",
  kind: "Restaurant & stay",
  table: "Table 7",
};

/* What the venue page offers. `addon` features are optional extras. */
export const venueFeatures = [
  { id: "menu", title: "Digital menu", text: "Your full menu with photos, prices and veg / non-veg marks. Change it any time without reprinting." },
  { id: "order", title: "Order from the table", text: "Guests pick dishes and send the order with their table number. An optional add-on.", addon: true },
  { id: "book", title: "Book a room", text: "Room types and a booking request, for hotels and stays." },
  { id: "connect", title: "Review, call, WhatsApp, save", text: "Google review, call, WhatsApp and save contact buttons on the same page." },
];

/* SAMPLE menu for the mock-ups. Prices in rupees. */
export const sampleMenu = [
  { name: "Masala corn bhel", price: 220, veg: true },
  { name: "Paneer tikka", price: 340, veg: true },
  { name: "Kolhapuri chicken", price: 420, veg: false },
  { name: "Dal khichdi, ghee", price: 260, veg: true },
  { name: "Filter coffee", price: 120, veg: true },
];

export const sampleRooms = [
  { name: "Garden room", detail: "Queen bed · Garden view", price: 3800 },
  { name: "Banyan suite", detail: "King bed · Balcony", price: 5600 },
];

/* ---------- How it works ---------- */

export const steps = [
  { title: "Tell us about you", text: "Send your details, logo, photos, and for venues your menu and rooms." },
  { title: "We build your page", text: "We set up your Haki page and share a preview link to check." },
  { title: "Your card or stands arrive", text: "NFC cards, or QR + NFC table stands, linked to your page." },
  { title: "People tap and connect", text: "Customers open your page with a tap or a scan. No app needed." },
];

/* ---------- FAQ ---------- */

export const faqs = [
  {
    q: "Does the person tapping need an app?",
    a: "No. Phones with NFC open the page with a tap, and any phone camera can scan the QR code instead.",
  },
  {
    q: "Which phones can tap?",
    a: "Most recent Android phones and iPhones have NFC. If a phone can't tap, the QR code on the card or stand opens the same page.",
  },
  {
    q: "Can I change my details later?",
    a: "Yes. Your card or stand links to your Haki page, so when your number, menu or prices change, we update the page and nothing needs reprinting.",
  },
  {
    q: "Is table ordering included with the menu?",
    a: "The digital menu works on its own. Ordering from the table is an add-on you can switch on when you're ready.",
  },
  {
    q: "How many table stands do I need?",
    a: "Usually one per table, plus one at the reception or counter. We'll suggest a number when you tell us your layout.",
  },
  {
    q: "Can my whole team get cards?",
    a: "Yes. Each person gets their own card and page, with your company's branding.",
  },
];
