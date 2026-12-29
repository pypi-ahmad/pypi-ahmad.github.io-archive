import { Link } from "../../lib/router";
import styled from "styled-components";
import { motion } from "framer-motion";
import { homePageData } from "../../portfolio";
import { revealMotion } from "../../themeMotion";

const Container = styled.section`
  width: min(var(--container-max-width), calc(100% - (var(--page-gutter) * 2)));
  margin: 0 auto;
  /* A new topic after the evidence and project blocks: more air than the 1x section gap. */
  padding-block-start: calc(var(--section-spacing) * 1.5);
`;

const Method = styled(motion.div)`
  max-width: 820px;
  margin-bottom: 2rem;

  h2 {
    margin: 0 0 1rem;
    font-size: var(--section-title-size);
  }

  p {
    margin: 0;
    font-size: clamp(1.1rem, 2vw, 1.35rem);
    line-height: 1.7;
  }
`;

const WorkGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 560px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const WorkCard = styled(motion.article)`
  padding: 1.25rem;

  h3 {
    margin: 0 0 0.6rem;
    font-size: 1.05rem;
  }

  p {
    margin: 0;
    line-height: 1.55;
  }
  a {
    display: inline-flex;
    align-items: center;
    min-height: var(--touch-target);
    margin-top: 0.5rem;
    color: var(--accent-solid);
    text-underline-offset: 0.2em;
  }
`;

const Closing = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 2rem;
  align-items: center;
  margin-top: 2rem;
  padding: clamp(1.4rem, 4vw, 2.2rem);

  h2 {
    margin: 0 0 0.5rem;
    font-size: clamp(1.5rem, 3vw, 2rem);
  }

  p {
    max-width: 680px;
    margin: 0;
    line-height: 1.6;
  }

  @media (max-width: 700px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

const ContactLink = styled(Link)`
  flex: 0 1 auto;
  &:focus-visible {
    outline: 2px solid var(--accent-solid);
    outline-offset: 3px;
  }
`;

export default function HomeDetails() {
  return (
    <Container aria-labelledby="method-title">
      <Method {...revealMotion()}>
        <h2 id="method-title" className="text-primary">
          How I work
        </h2>
        <p className="text-secondary">{homePageData.method}</p>
      </Method>

      <WorkGrid>
        {homePageData.workAreas.map((area, index) => (
          <WorkCard
            {...revealMotion(index)}
            key={area.title}
            className="fill-card radius-surface panel"
          >
            <h3 className="text-primary">{area.title}</h3>
            <p className="text-secondary">{area.description}</p>
            <Link to={area.proof.href}>{area.proof.label}</Link>
          </WorkCard>
        ))}
      </WorkGrid>

      <Closing
        {...revealMotion()}
        className="fill-accent-soft panel-border radius-surface"
      >
        <div>
          <h2 className="text-primary">{homePageData.closing.title}</h2>
          <p className="text-secondary">
            {homePageData.closing.description}
          </p>
        </div>
        <ContactLink className="action fill-accent text-on-accent motion-action" to="/contact">
          Contact me
        </ContactLink>
      </Closing>
    </Container>
  );
}
