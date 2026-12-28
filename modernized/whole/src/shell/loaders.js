/**
 * Dynamic imports for every page component, by route `page` key.
 * Kept free of other imports so a tiny entry script can start the current page's download
 * while the shell and its libraries are still loading (see layouts/Base.astro).
 */
export const loaders = {
  home: () => import("../views/home/HomeComponent"),
  splash: () => import("../views/splash/Splash"),
  education: () => import("../views/education/EducationComponent"),
  experience: () => import("../views/experience/Experience"),
  contact: () => import("../views/contact/ContactComponent"),
  projects: () => import("../views/projects/Projects"),
  skills: () => import("../views/skills/SkillsPage"),
  fde: () => import("../views/fde/FdePage"),
  studyResources: () => import("../views/studyResources/StudyResourcesPage"),
  github: () => import("../views/github/GitHubPage"),
  notFound: () => import("../views/notFound/NotFound"),
};
