import { motion } from "framer-motion";
import { Link } from "../../lib/router";
import { homePageData, socialMediaLinks } from "../../portfolio";
import { revealMotion } from "../../themeMotion";
import "./Greeting.css";

export default function Greeting() {
  // Keep the main heading outside reveal wrappers so page identity is visible before entrances finish.
  return (
    <section
      id="greeting"
      className="greet-main panel panel--hero"
      aria-labelledby="home-title"
    >
      <div className="hero-copy">
        <div className="hero-atmosphere" aria-hidden="true" />
        <motion.p {...revealMotion(0, true)} className="eyebrow hero-eyebrow text-secondary">
          {homePageData.hero.eyebrow}
        </motion.p>
        <h1
          id="home-title"
          className="greeting-text text-primary font-heading transition-text"
        >
          {homePageData.hero.title}
        </h1>
        <motion.p
          {...revealMotion(1, true)}
          className="greeting-text-p text-secondary transition-text"
        >
          {homePageData.hero.introduction}
        </motion.p>
        <motion.div {...revealMotion(2, true)} className="hero-actions">
          <Link
            className="action button fill-accent text-on-accent border-soft radius-control transition-surface"
            to="/contact"
          >
            Contact me
          </Link>
          <a
            className="action button button-secondary text-primary border-soft radius-control transition-surface"
            href="#professional-work"
          >
            View professional work
          </a>
          {socialMediaLinks.github?.trim() && (
            <a className="action button button-secondary text-primary border-soft radius-control" href={socialMediaLinks.github.trim()}>
              View GitHub profile
            </a>
          )}
        </motion.div>
      </div>

    </section>
  );
}
