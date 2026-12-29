import { motion } from "framer-motion";
import { useId } from "react";
import { revealMotion } from "../../themeMotion";
import "./ExperienceCard.css";
import CaseStudyDisclosure from "../CaseStudy/CaseStudyDisclosure";

function DetailList({ title, items, level = 4 }) {
  const Heading = `h${level}`;
  return (
    <section className="experience-detail-group">
      <Heading className="text-primary">{title}</Heading>
      <ul>
        {items.map(item => <li key={item} className="text-secondary">{item}</li>)}
      </ul>
    </section>
  );
}

function Outcomes({ outcomes, level = 4, projectHeadingId }) {
  const id = useId();
  const Heading = `h${level}`;
  return <section className="experience-outcomes" aria-labelledby={projectHeadingId ? `${projectHeadingId} ${id}` : id}>
    <Heading id={id} className="text-primary">Reported results</Heading>
    <ul>{outcomes.map(outcome => <li key={outcome.label} className="fill-evidence border-evidence">
      <strong className="text-evidence">{outcome.metric}</strong>
      <span className="text-primary">{outcome.label}</span>
      <small className="text-secondary">{outcome.context}</small>
    </li>)}</ul>
  </section>;
}

function ProjectGroup({ group }) {
  const id = group.id;
  return <section className="experience-project-group text-secondary" aria-labelledby={id}>
    <h4 id={id} tabIndex={-1} data-case-study-heading className="text-primary">{group.title}</h4>
    <p>{group.context}</p>
    {group.outcomes ? <Outcomes outcomes={group.outcomes} level={5} projectHeadingId={id} /> : null}
    <CaseStudyDisclosure headingId={id} label="Read project story">
    {group.story ? <div className="experience-story">
      <h5 className="text-primary">Problem</h5>
      <p>{group.story.problem}</p>
      <h5 className="text-primary">What changed the approach</h5>
      <p>{group.story.finding}</p>
      <DetailList title="Engineering decisions" items={group.story.decisions} level={5} />
      <h5 className="text-primary">What I learned</h5>
      <p>{group.story.lesson}</p>
    </div> : null}
    {group.subprojects?.map(project => <section key={project.title}>
      <h5 className="text-primary">{project.title}</h5>
      <p>{project.description}</p>
    </section>)}
    {group.contributions ? <DetailList title="My contributions" items={group.contributions} level={5} /> : null}
    </CaseStudyDisclosure>
  </section>;
}

export default function ExperienceCard({ experience }) {
  // Featured roles separate team context from personal contributions; older roles use descriptions.
  const isFeatured = Boolean(experience.projectGroups || experience.systemContext);

  return (
    <motion.article
      {...revealMotion()}
      className={`experience-card${isFeatured ? " experience-card--featured" : ""} fill-card border-soft`}
    >
      <header className="experience-card-header">
        <a className="experience-card-logo-link" href={experience.companyUrl} target="_blank" rel="noopener noreferrer">
          <img
            className="experience-card-logo"
            src={`/images/${experience.logoPath}`}
            alt={`${experience.company} logo`}
            loading="lazy"
            decoding="async"
            width={70}
            height={70}
          />
        </a>
        <div className="experience-card-identity">
          <h3 className="text-primary">{experience.title}</h3>
          <a href={experience.companyUrl} target="_blank" rel="noopener noreferrer" className="text-secondary">
            {experience.company}
          </a>
        </div>
        <div className="experience-card-meta text-secondary">
          <span>{experience.duration}</span>
          <span>{experience.location}</span>
        </div>
      </header>

      {isFeatured ? (
        <div className="experience-featured-body">
          {experience.projectGroups ? experience.projectGroups.map(group => (
            <ProjectGroup key={group.id} group={group} />
          )) : <>
          {experience.story ? <section className="experience-story text-secondary">
            <h4 id={experience.story.id} tabIndex={experience.story.id ? -1 : undefined} data-case-study-heading={experience.story.id ? true : undefined} className="text-primary">{experience.story.title}</h4>
            <p>{experience.story.problem}</p>
          </section> : null}
          <Outcomes outcomes={experience.outcomes} />
          <CaseStudyDisclosure headingId={experience.story?.id} label="Read project story">
          {experience.story ? <section className="experience-story text-secondary">
            <h4 className="text-primary">What changed the approach</h4>
            <p>{experience.story.finding}</p>
            <DetailList title="Engineering decisions" items={experience.story.decisions} />
            <h4 className="text-primary">What I learned</h4>
            <p>{experience.story.lesson}</p>
          </section> : null}
          <div className="experience-detail-grid">
            <DetailList title="Project context" items={experience.systemContext} />
            <DetailList title="My contributions" items={experience.contributions} />
          </div>
          </CaseStudyDisclosure>
          </>}
          <aside className="experience-disclosure text-secondary border-soft">
            <strong className="text-primary">Scope note</strong>
            <p>{experience.disclosureNote}</p>
          </aside>
        </div>
      ) : (
        <ul className="experience-description-list">
          {experience.descriptions.map(description => (
            <li key={description} className="text-secondary">{description}</li>
          ))}
        </ul>
      )}
    </motion.article>
  );
}
