/**
 * Academic degrees in the order supplied by the content module.
 *
 * Maps `degrees.degrees` to DegreeCard components.
 * Used inside the Education page.
 */
import { motion } from "framer-motion";
import { revealMotion } from "../../themeMotion";
import "./Educations.css";
import DegreeCard from "../../components/degreeCard/DegreeCard";
import { degrees } from "../../portfolio";

function Educations() {
  return (
    <section className="education-section" id="educations" aria-labelledby="degrees-title">
      <motion.div {...revealMotion()} className="education-section-heading">
        <p className="eyebrow education-section-label text-secondary">
          Academic foundation
        </p>
        <h2 id="degrees-title" className="educations-header text-primary">
          Degrees
        </h2>
        <p className="text-secondary">
          Computer science engineering followed by postgraduate study in data
          analytics and decision sciences.
        </p>
      </motion.div>
      <motion.div {...revealMotion()} className="educations-body-div">
        {degrees.degrees.map((degree) => {
          return (
            <DegreeCard key={degree.title} degree={degree} />
          );
        })}
      </motion.div>
    </section>
  );
}

export default Educations;
