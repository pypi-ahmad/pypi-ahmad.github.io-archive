import { Link } from "../../lib/router";
import "./NotFound.css";

// Dead ends should lead somewhere: the three pages a visitor most likely wanted.
const shortcuts = [
  ["/projects", "Projects"],
  ["/experience", "Experience"],
  ["/contact", "Contact"],
];

function NotFound() {
  return (
    <>
      <section
        className="not-found-card fill-alt panel transition-elevated"
        aria-labelledby="not-found-title"
      >
        <p className="not-found-code text-primary">
          404
        </p>
        <h1 id="not-found-title" className="not-found-title text-primary">
          Page not found
        </h1>
        <p className="not-found-description text-secondary">
          This page does not exist or has moved. Return home, or go straight to the work.
        </p>
        <div className="not-found-actions motion-fade" data-motion="fade">
          <Link
            to="/home"
            className="action not-found-link fill-accent text-on-accent"
          >
            Return home
          </Link>
        </div>
        <ul className="not-found-shortcuts" aria-label="Popular pages">
          {shortcuts.map(([to, label]) => (
            <li key={to}>
              <Link to={to} className="text-accent">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default NotFound;
