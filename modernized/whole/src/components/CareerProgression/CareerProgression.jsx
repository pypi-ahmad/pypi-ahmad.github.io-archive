import { useId } from "react";
import { motion } from "framer-motion";
import { revealMotion } from "../../themeMotion";
import { careerProgression, careerStages } from "../../data/experience";
import "./CareerProgression.css";

export default function CareerProgression() {
  const titleId = useId();
  return (
    <section className="career-section text-secondary" aria-labelledby={titleId}>
      <p className="career-section__label text-secondary">{careerProgression.label}</p>
      <h2 id={titleId} className="text-primary">{careerProgression.title}</h2>
      <p className="career-section__intro">{careerProgression.introduction}</p>
      <ol className="career-progression">
        {careerStages.map((stage, index) => (
          <motion.li {...revealMotion(index)} key={stage.title} className="fill-card border-soft">
            <p>{stage.period}</p>
            <h3 className="text-primary">{stage.title}</h3>
            <p>{stage.description}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
