import { Link } from "../../lib/router";
import "./NotFound.css";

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
          This page does not exist or has moved. Return home to explore the portfolio.
        </p>
        <div className="not-found-actions motion-fade" data-motion="fade">
          <Link
            to="/home"
            className="not-found-link fill-accent text-on-accent"
          >
            Return home
          </Link>
        </div>
      </section>
    </>
  );
}

export default NotFound;
