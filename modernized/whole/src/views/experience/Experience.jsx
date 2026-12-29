import { motion } from "framer-motion";
import ExperienceCard from "../../components/experienceCard/ExperienceCard";
import { experience } from "../../portfolio.js";
import CareerProgression from "../../components/CareerProgression/CareerProgression";
import { revealMotion } from "../../themeMotion";
import "./Experience.css";

export default function Experience() {
  const roles = experience.sections.flatMap(section => section.experiences);

  return (
    <>
      <section
        className="experience-hero panel panel--hero"
        aria-labelledby="experience-title"
      >
        <motion.p {...revealMotion(0, true)} className="eyebrow experience-eyebrow text-secondary">
          {experience.eyebrow}
        </motion.p>
        <h1 id="experience-title" className="text-primary">{experience.title}</h1>
        <motion.p {...revealMotion(1, true)} className="experience-intro text-secondary">
          {experience.description}
        </motion.p>
      </section>

      <section className="experience-timeline" aria-labelledby="roles-title">
        <motion.div {...revealMotion()} className="experience-section-heading">
          <h2 id="roles-title" className="text-primary">Roles</h2>
          <p className="text-secondary">
            Recent work first, with employer outcomes separated from individual contributions.
          </p>
        </motion.div>
        <div className="experience-role-list">
          {roles.map(role => (
            <ExperienceCard key={`${role.company}-${role.title}`} experience={role} />
          ))}
        </div>
      </section>
      <CareerProgression />
    </>
  );
}
