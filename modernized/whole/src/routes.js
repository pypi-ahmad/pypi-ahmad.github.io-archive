/**
 * Route table: the single source for every page's URL, island and <head> metadata.
 * `page` selects the component PageShell loads; `path` is the canonical URL path.
 * The same title and description feed the document head, Open Graph and Twitter tags.
 */
import { greeting } from "./data/greeting";
import {
  contactPageData,
  experience,
  fdePageData,
  projectsHeader,
  settings,
  skillsPageData,
  studyResourcesPageData,
} from "./portfolio";

export const SITE_URL = "https://pypi-ahmad.github.io";

/**
 * Records with a `nav` label appear in the header menu. `navGroup` places them: "main" (default) sits in
 * the bar, "more" in the overflow menu, "action" is the filled Contact button, and "mobile" appears only
 * in the small-screen panel. Exam prep has no `nav`; the footer links to it.
 */
export const routes = [
  {
    slug: undefined,
    page: settings.isSplash ? "splash" : "home",
    path: "/",
    title: "Ahmad Mujtaba | Production AI Engineer",
    description: greeting.subTitle,
  },
  {
    // /home and / describe one document, so /home canonicalises to the root.
    slug: "home",
    page: "home",
    nav: "Home",
    navGroup: "mobile",
    path: "/",
    title: "Ahmad Mujtaba | Production AI Engineer",
    description: greeting.subTitle,
  },
  {
    slug: "experience",
    page: "experience",
    nav: "Experience",
    path: "/experience",
    title: "Experience | Ahmad Mujtaba",
    description: experience.description,
  },
  {
    slug: "projects",
    page: "projects",
    nav: "Projects",
    path: "/projects",
    title: "AI engineering projects | Ahmad Mujtaba",
    description: projectsHeader.description,
  },
  {
    slug: "skills",
    page: "skills",
    nav: "Skills",
    path: "/skills",
    title: "Skills | Ahmad Mujtaba",
    description: skillsPageData.subtitle,
  },
  {
    slug: "fde",
    page: "fde",
    nav: "Forward-deployed AI",
    navGroup: "more",
    path: "/fde",
    title: "FDE learning journey | Ahmad Mujtaba",
    description: fdePageData.description,
  },
  {
    slug: "education",
    page: "education",
    nav: "Education",
    navGroup: "more",
    path: "/education",
    title: "Education & certifications | Ahmad Mujtaba",
    description:
      "Degrees in computer science and data analytics, with credentials in generative AI, Google Cloud, machine learning, deep learning, and data systems.",
  },
  {
    slug: "study-resources",
    page: "studyResources",
    path: "/study-resources",
    title: "Claude certification exam prep | Ahmad Mujtaba",
    description: studyResourcesPageData.description,
  },
  {
    slug: "github",
    page: "github",
    nav: "GitHub stats",
    navGroup: "more",
    path: "/github",
    title: "GitHub statistics & contribution arcade | Ahmad Mujtaba",
    description:
      "Explore Ahmad Mujtaba's GitHub statistics, contribution history, and seven playable contribution games.",
  },
  {
    slug: "contact",
    page: "contact",
    nav: "Contact",
    navGroup: "action",
    path: "/contact",
    title: "Contact | Ahmad Mujtaba",
    description: contactPageData.contactSection.description,
  },
  {
    slug: "splash",
    page: "splash",
    path: "/",
    title: "Loading | Ahmad Mujtaba",
    description: "Loading Ahmad Mujtaba’s portfolio.",
    noindex: true,
  },
];


/** Header menu entries by group: [href, label]. /home is the menu's home link; / is the same document. */
const navGroup = (group) =>
  routes.filter((route) => route.nav && (route.navGroup ?? "main") === group).map((route) => [`/${route.slug}`, route.nav]);
export const navGroups = { main: navGroup("main"), more: navGroup("more"), action: navGroup("action"), mobile: navGroup("mobile") };
/** The small-screen panel lists everything flat, with the action first. */
export const navItems = [...navGroups.action, ...navGroups.mobile, ...navGroups.main, ...navGroups.more];

/** The route that serves a URL path, tolerating a trailing slash. */
export const routeFor = (pathname) =>
  routes.find((route) => route.slug === (pathname.replace(/^\/+|\/+$/g, "") || undefined));

/** Served as dist/404.html by GitHub Pages for any unknown URL. */
export const notFoundRoute = {
  page: "notFound",
  title: "Page not found | Ahmad Mujtaba",
  description: "This page could not be found on Ahmad Mujtaba’s portfolio.",
  noindex: true,
};
