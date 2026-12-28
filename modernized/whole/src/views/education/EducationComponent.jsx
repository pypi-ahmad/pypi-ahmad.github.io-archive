/**
 * Education Page (/education)
 *
 * Recruiter-facing proof sheet for academic background and certifications.
 */
import { motion } from "framer-motion";
import { Link } from "../../lib/router";
import Educations from "../../containers/education/Educations";
import Certifications from "../../containers/certifications/Certifications";
import { revealMotion } from "../../themeMotion";
import "./EducationComponent.css";

function Education() {
  return (
    <>
      <div className="education-content">
        <section
          className="education-hero panel panel--hero"
          aria-labelledby="education-title"
        >
          <motion.p {...revealMotion(0, true)} className="eyebrow education-eyebrow text-secondary">
            Education & credentials
          </motion.p>
          <h1 id="education-title" className="text-primary">
            Academic foundations for AI engineering.
          </h1>
          <motion.p {...revealMotion(1, true)} className="education-intro text-secondary">
            Degrees in data analytics and computer science, with credentials
            in generative AI, Google Cloud, machine learning, deep learning, and data systems.
          </motion.p>
        </section>

        <Educations />
        <Certifications />

        <motion.section
          {...revealMotion()}
          className="education-projects-bridge fill-card panel-border radius-surface"
          aria-labelledby="education-projects-title"
        >
          <div>
            <p className="eyebrow education-eyebrow text-secondary">
              Learning put into practice
            </p>
            <h2 id="education-projects-title" className="text-primary">
              See how I apply what I learn.
            </h2>
            <p className="text-secondary">
              Explore open-source work across model training, agents,
              evaluation, document AI, local-first tools, and developer
              workflows.
            </p>
          </div>
          <Link
            className="action education-projects-link fill-accent text-on-accent radius-control"
            to="/projects"
          >
            View projects
          </Link>
        </motion.section>
      </div>
    </>
  );
}

export default Education;
