/**
 * Certifications and course certificates, grouped by focus area.
 *
 * Maps `certifications.certifications` to CertificationCard components.
 * Used inside the Education page.
 */
import { motion } from "framer-motion";
import { revealMotion } from "../../themeMotion";
import "./Certifications.css";
import { certifications } from "../../portfolio";
import CertificationCard from "../../components/certificationCard/CertificationCard";

// Authored order keeps the reading hierarchy stable when credential records are reordered.
const categoryOrder = [
  "Generative AI",
  "Machine Learning",
  "Deep Learning",
  "Data Science",
  "Data Engineering",
];

const professionalCredentials = certifications.certifications.filter(
  certificate => certificate.credentialType === "professional"
);
const skillBadges = certifications.certifications.filter(
  certificate => certificate.credentialType === "skill-badge"
);
const courseCertificates = certifications.certifications.filter(
  certificate => certificate.credentialType !== "professional" && certificate.credentialType !== "skill-badge"
);

function Certifications() {
  return (
    <>
      <section
        className="education-section"
        id="professional-certification"
        aria-labelledby="professional-certification-title"
      >
        <motion.div {...revealMotion()} className="education-section-heading">
          <p className="eyebrow education-section-label text-secondary">
            Featured achievements
          </p>
          <h2
            id="professional-certification-title"
            className="certs-header text-primary"
          >
            Professional certifications
          </h2>
          <p className="text-secondary">
            Anthropic certifications in Claude architecture and foundations, and a Google Cloud partner specialist credential.
          </p>
        </motion.div>
        <motion.div {...revealMotion()} className="professional-certification-body">
          {professionalCredentials.map(certificate => (
            <CertificationCard
              key={certificate.title}
              certificate={certificate}
             
              headingLevel={3}
            />
          ))}
        </motion.div>
      </section>

      <section
        className="education-section"
        id="google-cloud-skill-badges"
        aria-labelledby="google-cloud-skill-badges-title"
      >
        <motion.div {...revealMotion()} className="education-section-heading">
          <p className="eyebrow education-section-label text-secondary">
            Google Cloud
          </p>
          <h2
            id="google-cloud-skill-badges-title"
            className="certs-header text-primary"
          >
            Skill badges
          </h2>
          <p className="text-secondary">
            Issued Google Cloud skill badges for Gemini Enterprise and Antigravity.
          </p>
        </motion.div>
        <motion.div {...revealMotion()} className="professional-certification-body">
          {skillBadges.map(certificate => (
            <CertificationCard
              key={certificate.title}
              certificate={certificate}
             
              headingLevel={3}
            />
          ))}
        </motion.div>
      </section>

      <section className="education-section" id="certs" aria-labelledby="certs-title">
        <motion.div {...revealMotion()} className="education-section-heading">
          <p className="eyebrow education-section-label text-secondary">
            Focused learning
          </p>
          <h2 id="certs-title" className="certs-header text-primary">
            Course certificates
          </h2>
          <p className="text-secondary">
            {courseCertificates.length} course-completion certificates grouped by focus area for faster review.
          </p>
        </motion.div>
        <div className="certification-groups">
          {categoryOrder.map((category) => {
            const categoryCertificates = courseCertificates.filter(
              certificate => certificate.category === category
            );

            return (
              <motion.section
                {...revealMotion()}
                className="certification-group"
                key={category}
                aria-labelledby={`certification-group-${category.toLowerCase().replaceAll(" ", "-")}`}
              >
                <div className="certification-group-heading">
                  <h3
                    id={`certification-group-${category.toLowerCase().replaceAll(" ", "-")}`}
                    className="text-primary"
                  >
                    {category}
                  </h3>
                  <span className="text-secondary">
                    {categoryCertificates.length} {categoryCertificates.length === 1 ? "credential" : "credentials"}
                  </span>
                </div>
                <div className="certs-body-div">
                  {categoryCertificates.map(cert => (
                    <CertificationCard
                      key={cert.title}
                      certificate={cert}
                     
                    />
                  ))}
                </div>
              </motion.section>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default Certifications;
