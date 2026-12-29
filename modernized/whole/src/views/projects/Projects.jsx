import { motion } from "framer-motion";
import ProjectCard from "../../components/ProjectCard/ProjectCard";
import CaseStudy from "../../components/CaseStudy/CaseStudy";
import { projectsHeader, projects, caseStudies, featuredCaseStudies, socialMediaLinks } from "../../portfolio.js";
import { revealMotion } from "../../themeMotion";
import "./Projects.css";

const coveredRepositories = new Set(caseStudies.flatMap(study => study.repositories.map(repository => repository.url)));
const moreProjects = projects.data.filter(project => !coveredRepositories.has(project.url));

export default function Projects() {
  return (
    <>
      <section
        className="projects-hero panel panel--hero"
        aria-labelledby="projects-title"
      >
        <h1 id="projects-title" className="text-primary">
          {projectsHeader.title}
        </h1>
        <motion.p {...revealMotion(1, true)} className="projects-intro text-secondary">
          {projectsHeader.description}
        </motion.p>
        <motion.div {...revealMotion(2, true)}>
          <a
            className="action projects-github-link fill-accent text-on-accent radius-control"
            href={socialMediaLinks.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub profile
          </a>
        </motion.div>
      </section>

      <section className="projects-section" aria-label="Project case studies">
        <h2>Selected projects</h2>
        {featuredCaseStudies.map(study => <CaseStudy key={study.id} study={study} />)}
        <h2>More case studies</h2>
        <p>For document work: choose DocLayout for batch conversion and saved field review, GroundMark for page parsing and cited chat, or Paperplane to compare explicit local and cloud parsing engines.</p>
        {caseStudies.filter(study => !featuredCaseStudies.includes(study)).map(study => <CaseStudy key={study.id} study={study} />)}
      </section>
      <section className="projects-section" aria-labelledby="recent-projects-title">
        <motion.div {...revealMotion()} className="projects-section-heading">
          <h2 id="recent-projects-title" className="text-primary">
            More projects
          </h2>
        </motion.div>
        <div className="repo-cards-div-main">
          {moreProjects.map((project, index) => (
            <ProjectCard
              key={project.url}
              repo={project}
              index={index + 1}
            />
          ))}
        </div>
      </section>
    </>
  );
}
