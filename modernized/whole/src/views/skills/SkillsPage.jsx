import { motion } from "framer-motion";
import { Link } from "../../lib/router";
import ProjectCard from "../../components/ProjectCard/ProjectCard";
import { homePageData, projects, skillsPageData } from "../../portfolio";
import { revealMotion } from "../../themeMotion";
import "./SkillsPage.css";

export default function SkillsPage() {
  // These names must match projects.data exactly; content tests guard the cross-file references.
  const featuredProjects = skillsPageData.featuredProjectNames.map(name =>
    projects.data.find(project => project.name === name)
  );

  return (
    <>
      <section
        className="skills-hero panel panel--hero"
        aria-labelledby="skills-title"
      >
        <motion.p {...revealMotion(0, true)} className="eyebrow skills-eyebrow text-secondary">
          {skillsPageData.eyebrow}
        </motion.p>
        <h1 id="skills-title" className="text-primary">
          {skillsPageData.title}
        </h1>
        <motion.p {...revealMotion(1, true)} className="skills-intro text-secondary">
          {skillsPageData.subtitle}
        </motion.p>
      </section>

      <section className="skills-section" aria-labelledby="capabilities-title">
        <motion.div {...revealMotion()} className="skills-section-heading">
          <h2 id="capabilities-title" className="text-primary">Core capabilities</h2>
          <p className="text-secondary">
            The systems I build and how I evaluate them.
          </p>
        </motion.div>
        <div className="capability-grid">
          {skillsPageData.capabilities.map((capability, index) => (
            <motion.article
              {...revealMotion(index)}
              key={capability.title}
              className="capability-card fill-card radius-surface panel"
            >
              <h3 className="text-primary">{capability.title}</h3>
              <p className="text-secondary">{capability.description}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="skills-section" aria-labelledby="toolkit-title">
        <div className="skills-section-heading">
          <h2 id="toolkit-title" className="text-primary">Tools in context</h2>
          <p className="text-secondary">Tools are grouped by where I’ve used them, without a proficiency ranking. Some appear in more than one context.</p>
        </div>
        <div className="toolkit-grid">
          {skillsPageData.toolGroups.map((group, index) => <motion.article {...revealMotion(index)} key={group.title} className="toolkit-group fill-card border-soft" aria-labelledby={`tool-group-${index}`}>
            <h3 id={`tool-group-${index}`} className="text-primary">{group.title}</h3>
            <p className="toolkit-description text-secondary">{group.description}</p>
            <div className="toolkit-examples">
              {group.examples.map(example => <div className="toolkit-example" key={example.label}>
                <ul className="skill-tags" aria-label={`${example.label} tools`}>
                  {example.tools.map(tool => <li key={tool} className="text-primary border-soft">{tool}</li>)}
                </ul>
                <p className="text-secondary">{example.context}</p>
                {example.href.startsWith("/")
                  ? <Link className="skills-evidence-link" to={example.href}>{example.label}</Link>
                  : <a className="skills-evidence-link" href={example.href}>{example.label}</a>}
              </div>)}
            </div>
          </motion.article>)}
        </div>
      </section>

      <section className="skills-section" aria-labelledby="skills-evidence-title">
        <motion.div {...revealMotion()} className="skills-section-heading">
          <h2 id="skills-evidence-title" className="text-primary">Evidence in practice</h2>
          <p className="text-secondary">
            Reported employer results and public projects show where I’ve used these skills.
          </p>
        </motion.div>
        <ul className="skills-outcome-grid">
          {homePageData.outcomes.map((outcome, index) => (
            <motion.li
              {...revealMotion(index)}
              key={outcome.label}
              className="fill-evidence panel-border panel--evidence radius-surface"
            >
              <strong className="text-evidence">{outcome.metric}</strong>
              <h3 className="text-primary">{outcome.label}</h3>
              <p className="text-secondary">{outcome.context}</p>
            </motion.li>
          ))}
        </ul>
        <div className="skills-proof-grid">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.url} repo={project} index={index + 1} priority />
          ))}
        </div>
      </section>

      <section className="skills-section" aria-labelledby="lifecycle-title">
        <div className="skills-section-heading">
          <h2 id="lifecycle-title" className="text-primary">AI system lifecycle</h2>
          <p className="text-secondary">These stages appear across my projects, rather than in one shared architecture. Each system uses the stages its problem needs.</p>
        </div>
        <ol className="skills-lifecycle text-primary">
          {skillsPageData.lifecycle.map((stage, index) => <li key={stage}>
            {index > 0 && <svg aria-hidden="true" className="skills-flow-arrow" width="18" height="18" viewBox="0 0 18 18"><path d="M2 9h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>}
            <span>{stage}</span>
          </li>)}
        </ol>
      </section>

      <section className="skills-section" aria-labelledby="learning-title">
        <div className="skills-section-heading skills-learning-heading">
          <h2 id="learning-title" className="text-primary">Currently exploring</h2>
          <p className="text-secondary">{skillsPageData.learningIntroduction}</p>
        </div>
        <div className="skills-learning-grid">
          {skillsPageData.learning.map((area, index) => <motion.article {...revealMotion(index)} key={area.title} className="skills-learning-card fill-card border-soft" aria-labelledby={`learning-area-${index}`}>
            <h3 id={`learning-area-${index}`} className="text-primary">{area.title}</h3>
            <ul className="skill-tags">
              {area.topics.map(topic => <li key={topic} className="text-secondary border-soft">{topic}</li>)}
            </ul>
          </motion.article>)}
        </div>
      </section>

      <motion.section
        {...revealMotion()}
        className="skills-cta fill-accent-soft panel-border radius-surface"
      >
        <div>
          <h2 className="text-primary">See the skills in working systems.</h2>
          <p className="text-secondary">
            Explore the implementation details or contact me about an AI engineering role or project.
          </p>
        </div>
        <div className="skills-cta-actions">
          <Link to="/projects" className="action fill-accent text-on-accent">
            View projects
          </Link>
          <Link to="/contact" className="action text-primary border-soft">
            Contact me
          </Link>
        </div>
      </motion.section>
    </>
  );
}
