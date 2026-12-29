import { Link } from "../../lib/router";
import { motion } from "framer-motion";
import { revealMotion } from "../../themeMotion";
import { homeMetrics, featuredProfessionalProjects } from "../../data/homePage";
import "./ProfessionalWork.css";

export function MetricsStrip() {
  return <section className="metrics-section text-secondary" aria-label="Professional results">
    <ul className="metrics-strip fill-evidence border-evidence">
      {homeMetrics.map(metric => <li key={metric.label}>
        <Link to={metric.href} aria-label={`${metric.label}: ${metric.value}. Read the project story.`}>
          <strong className="text-evidence">{metric.value}</strong>
          <span className="metric-label text-accent">{metric.label}</span>
          <span className="metric-context text-secondary">{metric.context}</span>
        </Link>
      </li>)}
    </ul>
    <p className="metrics-disclosure">Reported team and system results from internal employer evaluations. Project stories explain the scope and my contributions.</p>
  </section>;
}

export default function ProfessionalWork() {
  return <section id="professional-work" className="professional-section text-secondary" aria-labelledby="professional-work-title">
    <h2 id="professional-work-title" className="text-primary">Featured professional projects</h2>
    <Link className="professional-link" to="/experience">View all professional work</Link>
    <div className="professional-grid">
      {featuredProfessionalProjects.map((project, index) => <motion.article {...revealMotion(index)} key={project.id} aria-labelledby={`professional-${project.id}`} className="fill-card border-soft">
        <p className="professional-company">{project.company}</p>
        <h3 id={`professional-${project.id}`} className="text-primary">{project.title}</h3>
        <p>{project.summary}</p>
        <details className="professional-contribution">
          <summary className="text-primary">My contribution</summary>
          <p>{project.contribution}</p>
        </details>
        <Link className="professional-link" to={`/experience#${project.id}`} aria-label={`Read ${project.title} professional story`}>Read project story</Link>
      </motion.article>)}
    </div>
  </section>;
}
