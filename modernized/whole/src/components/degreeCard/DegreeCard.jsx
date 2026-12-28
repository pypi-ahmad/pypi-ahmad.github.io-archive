import "./DegreeCard.css";

// Coursework keeps older data compatible by stripping its decorative prefix at the display boundary.
function DegreeCard({ degree }) {
  return (
    <article
      className="degree-card layer-card shadow-sm fill-card panel-border radius-surface"
    >
      <div className="degree-card__logo" aria-hidden="true">
        <img
          src={`/images/${degree.logoPath}`}
          alt=""
          loading="lazy"
          decoding="async"
          width={88}
          height={88}
        />
      </div>
      <div className="degree-card__content">
        <p className="degree-card__duration text-secondary">
          {degree.duration}
        </p>
        <h3 className="text-primary">{degree.subtitle}</h3>
        <p className="degree-card__institution text-secondary">
          {degree.title}
        </p>
        <ul className="degree-card__coursework text-secondary">
          {degree.descriptions.map(description => (
            <li key={description}>{description.replace(/^⚡\s*/, "")}</li>
          ))}
        </ul>
        <a
          className="degree-card__link text-accent"
          href={degree.websiteLink}
          aria-label={`Visit institution: ${degree.title}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit institution <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

export default DegreeCard;
