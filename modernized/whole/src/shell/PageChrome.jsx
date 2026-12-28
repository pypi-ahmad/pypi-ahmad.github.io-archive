/**
 * PageChrome — the header, `<main id="main-content">` landmark and footer that
 * every content page shares. Views render only their sections; this module owns
 * the frame, so a new page cannot forget the skip-link target or the footer.
 *
 * `chrome` maps a route's `page` key to the legacy class names its stylesheet
 * hangs off: `wrapper` is the outer div (null for none), `main` the landmark.
 * Pages missing from the map (splash) render bare.
 */
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import "./Page.css";

export const chrome = {
  home: { wrapper: "" },
  education: { wrapper: "education-main" },
  experience: { wrapper: "experience-main" },
  contact: { wrapper: "contact-main", main: "basic-contact" },
  projects: { wrapper: "projects-main" },
  skills: { wrapper: "skills-main" },
  fde: { wrapper: "fde-main", main: "text-secondary" },
  studyResources: { wrapper: "resources-main", main: "text-secondary" },
  github: { wrapper: null, main: "gh gh-page" },
  notFound: { wrapper: "not-found-main", main: "basic-not-found" },
};

export default function PageChrome({ page, children }) {
  const frame = chrome[page];
  if (!frame) return children;

  const content = (
    <>
      <Header />
      <main id="main-content" className={frame.main}>
        {children}
      </main>
      <Footer />
    </>
  );
  return frame.wrapper === null ? content : <div className={frame.wrapper || undefined}>{content}</div>;
}
