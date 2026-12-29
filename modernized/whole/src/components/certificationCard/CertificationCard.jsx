import "./CertificationCard.css";

// Credentials can expose verification, a PDF, or both; missing optional fields must stay absent.
function CertificationCard({ certificate, headingLevel = 4 }) {
  const Title = headingLevel === 3 ? "h3" : "h4";

  return (
    <article
      className={`cert-card${certificate.badgeImagePath ? " cert-card--has-badge" : ""} layer-card shadow-sm fill-card panel-border radius-surface`}
    >
      <div className="cert-card__heading">
        <div>
          <p className="cert-card__issuer text-secondary">
            {certificate.subtitle}
          </p>
          <Title className="cert-card__title text-primary">
            {certificate.title}
          </Title>
          {certificate.completionDate ? (
            <p className="cert-card__date text-secondary">
              {certificate.dateLabel || "Completed"} {certificate.completionDate}
            </p>
          ) : null}
          {certificate.summary ? (
            <p className="cert-card__summary text-secondary">
              {certificate.summary}
            </p>
          ) : null}
          {certificate.highlights?.length ? (
            <ul className="cert-card__highlights" aria-label="Course topics">
              {certificate.highlights.map(highlight => (
                <li key={highlight} className="text-secondary">
                  {highlight}
                </li>
              ))}
            </ul>
          ) : null}
          {certificate.skills?.length ? (
            <>
              <p className="cert-card__skills-label">Skills</p>
              <ul className="cert-card__highlights" aria-label="Credential skills">
                {certificate.skills.map(skill => (
                  <li key={skill} className="text-secondary">
                    {skill}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
        {certificate.badgeImagePath ? (
          <img
            className="cert-card__badge"
            src={certificate.badgeImagePath}
            alt=""
            width={240}
            height={240}
            loading="lazy"
            decoding="async"
          />
        ) : null}
      </div>
      <div className="cert-card__actions">
        {certificate.certificateLink ? (
          <a
            href={certificate.certificateLink}
            aria-label={`Verify credential: ${certificate.title}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent"
          >
            Verify credential <span aria-hidden="true">↗</span>
          </a>
        ) : null}
        {certificate.pdfLink ? (
          <a
            href={certificate.pdfLink}
            aria-label={`View certificate PDF: ${certificate.title}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent"
          >
            View certificate PDF <span aria-hidden="true">↗</span>
          </a>
        ) : null}
      </div>
    </article>
  );
}

export default CertificationCard;
