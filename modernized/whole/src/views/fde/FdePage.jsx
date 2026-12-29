import { Link } from "../../lib/router";
import { motion } from "framer-motion";
import { revealMotion } from "../../themeMotion";
import { fdePageData, skillsPageData } from "../../portfolio";
import "./FdePage.css";

export default function FdePage() {
  return (
    <>
      <section className="fde-hero fill-feature border-soft" aria-labelledby="fde-title">
        <motion.p {...revealMotion(0, true)} className="fde-eyebrow text-secondary">{fdePageData.eyebrow}</motion.p>
        <h1 id="fde-title" className="text-primary">{fdePageData.title}</h1>
        <motion.p {...revealMotion(1, true)} className="fde-intro">{fdePageData.introduction}</motion.p>
      </section>
      <section className="fde-section" aria-labelledby="fde-foundations-title">
        <h2 id="fde-foundations-title" className="text-primary">Foundations I’m building on</h2>
        <p className="fde-section-intro">These capabilities come from my professional work and personal projects. They are not completed FDE milestones or a chronological curriculum. Each linked story explains my contribution.</p>
        <div className="fde-grid">
          {fdePageData.foundations.map((foundation, index) => <motion.article {...revealMotion(index)} key={foundation.title} aria-labelledby={`fde-foundation-${index}`} className="fde-card fill-card border-soft">
            <p className="fde-context text-secondary">{foundation.context}</p>
            <h3 id={`fde-foundation-${index}`} className="text-primary">{foundation.title}</h3>
            <p>{foundation.description}</p>
            <ul className="fde-evidence-links">
              {foundation.links.map(link => <li key={link.href}><Link to={link.href}>{link.label}</Link></li>)}
            </ul>
          </motion.article>)}
        </div>
      </section>
      <section className="fde-section" aria-labelledby="fde-learning-title">
        <h2 id="fde-learning-title" className="text-primary">Learning direction</h2>
        <p className="fde-section-intro">{fdePageData.learningIntroduction}</p>
        <ul className="fde-learning-list text-primary">
          {skillsPageData.learning.map(area => <li key={area.title}>{area.title}</li>)}
        </ul>
        <div className="fde-actions">
          <Link to="/skills">Explore my skills and learning</Link>
          <Link to="/contact">Contact me</Link>
        </div>
      </section>
    </>
  );
}
