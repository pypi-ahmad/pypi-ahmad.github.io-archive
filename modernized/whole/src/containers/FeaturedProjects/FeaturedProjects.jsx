import { Link } from "../../lib/router";
import styled from "styled-components";
import { motion } from "framer-motion";
import ProjectCard from "../../components/ProjectCard/ProjectCard";
import { featuredCaseStudies } from "../../portfolio";
import { revealMotion } from "../../themeMotion";

const Container = styled.section`
  width: min(var(--container-max-width), calc(100% - (var(--page-gutter) * 2)));
  margin: 0 auto;
  padding-block-start: var(--section-spacing);
  text-align: start;
`;

const Title = styled(motion.h2)`
  color: ${props => props.theme.text};
  font-size: var(--section-title-size);
  margin: 0 0 var(--stack-lg);

  @media (max-width: 768px) {
    font-size: var(--section-title-size);
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));
  gap: var(--section-gap-tight);


`;

const ProjectsLink = styled(Link)`
  margin-top: 2rem;
`;

export default function FeaturedProjects() {
  // Selection follows the authored project order rather than timestamps or a network response.
  return (
    <Container id="selected-work" aria-labelledby="selected-work-title">
      <Title
        id="selected-work-title"
       
        {...revealMotion()}
      >
        Selected projects
      </Title>
      <Grid>
        {featuredCaseStudies.map((project, index) => (
          <ProjectCard key={project.id} repo={project} caseStudy revealIndex={index} />
        ))}
      </Grid>
      <ProjectsLink className="action fill-accent text-on-accent motion-action" to="/projects">
        View projects
      </ProjectsLink>
    </Container>
  );
}
