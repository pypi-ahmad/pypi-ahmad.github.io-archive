/**
 * Footer — warm-dark closing band: who the site belongs to, and where to go next.
 * Links come from the shared social data, so a blank entry hides its link.
 */
import "./Footer.css";
import { Link } from "../../lib/router";
import { greeting, socialMediaLinks } from "../../portfolio.js";

export default function Footer() {
  const external = [
    ["GitHub", socialMediaLinks.github],
    ["LinkedIn", socialMediaLinks.linkedin],
  ].filter(([, href]) => href?.trim());

  return (
    <footer className="footer-div">
      <div className="footer-inner">
        <div className="footer-identity">
          <p className="footer-name">{greeting.fullName}</p>
          <p className="footer-role">{greeting.role}</p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <Link to="/contact">Contact</Link>
          <Link to="/study-resources">Exam prep</Link>
          {external.map(([label, href]) => (
            <a key={label} href={href.trim()}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
