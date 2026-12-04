// Base styles first, so each section's styles can override them.
import "./base.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CardSection from "./components/CardSection";
import VenueSection from "./components/VenueSection";
import { HowItWorks, Faq, Footer } from "./components/Closing";
import Contact from "./components/Contact";
import MobileBar from "./components/MobileBar";

/**
 * The public landing page at "/".
 * Everything it renders sits inside .hl-root, which is where all of
 * the landing styles are scoped, so they never reach the other pages.
 */
const Landing = () => (
  <div className="hl-root">
    <Navbar />
    <main>
      <Hero />
      <CardSection />
      <VenueSection />
      <HowItWorks />
      <Faq />
      <Contact />
    </main>
    <Footer />
    <MobileBar />
  </div>
);

export default Landing;
