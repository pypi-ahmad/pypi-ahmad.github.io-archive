/**
 * Contact Page (/contact)
 *
 * Contact-first hero and configured channel list.
 */
import ContactLinksList, { buildContactItems } from "../../components/socialMedia/ContactLinksList";
import { Link } from "../../lib/router";
import { motion } from "framer-motion";
import "./ContactComponent.css";
import { contactPageData } from "../../portfolio.js";
import { revealMotion } from "../../themeMotion";

const ContactData = contactPageData.contactSection;

function Contact() {
  const items = buildContactItems();
  // Derive the primary action from the same filtered list to avoid an empty mailto link.
  const email = items.find(item => item.key === "email");
  const github = items.find(item => item.key === "github");

  return (
    <>
      <section
        className="contact-hero panel panel--hero"
        aria-labelledby="contact-title"
      >
        <motion.p {...revealMotion(0, true)} className="eyebrow contact-eyebrow text-secondary">
          {ContactData.eyebrow}
        </motion.p>
        <h1 id="contact-title" className="text-primary">
          {ContactData.title}
        </h1>
        <motion.p {...revealMotion(1, true)} className="contact-intro text-secondary">
          {ContactData.description}
        </motion.p>
        {(email || github) && <motion.div {...revealMotion(2, true)} className="contact-actions">
          {email && <a
            className="action contact-action contact-action--primary fill-accent text-on-accent"
            href={email.href}
          >
            {ContactData.emailLabel}
          </a>}
          {github && <a
            className="action contact-action contact-action--secondary text-primary border-soft"
            href={github.href}
          >
            View GitHub profile
          </a>}
        </motion.div>}
      </section>
      {items.length > 0 ? <section
        className="contact-channels"
        aria-labelledby="contact-channels-title"
      >
        <motion.div {...revealMotion()} className="contact-section-heading">
          <h2 id="contact-channels-title" className="text-primary">
            {ContactData.channelsTitle}
          </h2>
        </motion.div>
        <ContactLinksList items={items} />
      </section> : <section className="contact-channels" aria-label="Contact availability">
        <p>Contact links are currently unavailable.</p>
        <Link to="/home" className="text-accent">Return home</Link>
      </section>}
    </>
  );
}

export default Contact;
