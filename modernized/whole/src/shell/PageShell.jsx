/**
 * PageShell — the one React island every Astro route mounts.
 *
 * Replaces the old App + Main pair: it supplies the providers each page needs
 * (error boundary, theme, motion, global styles, analytics, optional cursor) and
 * loads the requested page component on demand. Routing itself is done by Astro,
 * one HTML document per route, so there is no client-side route table here.
 */
import { lazy, Suspense, useEffect, useState } from "react";
import ReactGA from "react-ga4";
import AnimatedCursor from "react-animated-cursor";
import { MotionConfig } from "framer-motion";
import ErrorBoundary from "../components/ErrorBoundary";
import RouteNavigation from "../components/RouteNavigation";
import PageChrome from "./PageChrome";
import { GlobalStyles } from "../global";
import { settings } from "../portfolio";
import { ThemeControllerProvider } from "../themeController";

/** Page components by route `page` key; src/routes.js is the source of the keys. */
export const pages = {
  home: lazy(() => import("../views/home/HomeComponent")),
  splash: lazy(() => import("../views/splash/Splash")),
  education: lazy(() => import("../views/education/EducationComponent")),
  experience: lazy(() => import("../views/experience/Experience")),
  contact: lazy(() => import("../views/contact/ContactComponent")),
  projects: lazy(() => import("../views/projects/Projects")),
  skills: lazy(() => import("../views/skills/SkillsPage")),
  fde: lazy(() => import("../views/fde/FdePage")),
  studyResources: lazy(() => import("../views/studyResources/StudyResourcesPage")),
  github: lazy(() => import("../views/github/GitHubPage")),
  notFound: lazy(() => import("../views/notFound/NotFound")),
};

const loadingStyle = {
  minHeight: "100vh",
  display: "grid",
  placeItems: "center",
  padding: "2rem 1.5rem",
};

function PageContent({ page }) {
  const Page = pages[page];
  const [isDesktop, setIsDesktop] = useState(true);

  // An empty tracking ID keeps local and public browsing free of analytics calls.
  useEffect(() => {
    if (settings.googleTrackingID) {
      ReactGA.initialize(settings.googleTrackingID);
    }
  }, []);

  // The custom cursor is only shown on devices with a precise pointer (mouse).
  useEffect(() => {
    setIsDesktop(window.matchMedia("(pointer: fine)").matches);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <GlobalStyles />
      {settings.useCustomCursor && isDesktop && (
        <AnimatedCursor
          color="255, 64, 129"
          innerSize={8}
          outerSize={8}
          innerScale={1.2}
          outerScale={1}
          outerAlpha={0}
          trailingSpeed={8}
          innerStyle={{ zIndex: 9999 }}
          outerStyle={{ zIndex: 9999, display: "none" }}
          clickables={[
            "a",
            'input[type="text"]',
            'input[type="email"]',
            'input[type="number"]',
            'input[type="submit"]',
            'input[type="image"]',
            "label[for]",
            "select",
            "textarea",
            "button",
            ".link",
          ]}
        />
      )}
      <Suspense
        fallback={
          <main style={loadingStyle} aria-label="Loading page" aria-busy="true">
            Loading page…
          </main>
        }
      >
        <RouteNavigation />
        <PageChrome page={page}>
          <Page />
        </PageChrome>
      </Suspense>
    </MotionConfig>
  );
}

export default function PageShell({ page }) {
  return (
    <ErrorBoundary>
      <ThemeControllerProvider>
        <PageContent page={page} />
      </ThemeControllerProvider>
    </ErrorBoundary>
  );
}
