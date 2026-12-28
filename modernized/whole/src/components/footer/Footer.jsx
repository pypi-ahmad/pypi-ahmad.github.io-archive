/**
 * Footer — Simple site-wide footer with attribution.
 */
import "./Footer.css";
import { motion } from "framer-motion";
import { greeting } from "../../portfolio.js";
import { revealMotion } from "../../themeMotion";

export default function Footer() {
  return (
    <div className="footer-div fill-alt transition-elevated">
      <motion.div {...revealMotion()}>
        <p className="footer-text text-secondary transition-text">
          Made with <span role="img" aria-label="love">❤️</span> by {greeting.title2}
        </p>
      </motion.div>
    </div>
  );
}
