/** Structured data shared by every page's <head> (rendered in layouts/Base.astro). */
import { greeting } from "./data/greeting";
import { SITE_URL } from "./routes";

export const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/`,
  mainEntity: {
    "@type": "Person",
    name: "Ahmad Mujtaba",
    jobTitle: "AI & Data Science Engineer",
    url: `${SITE_URL}/`,
    sameAs: [
      "https://github.com/pypi-ahmad",
      "https://www.linkedin.com/in/ahmad-mle/",
      "https://x.com/pypi_ahmad",
      "https://www.instagram.com/dataintuitionist/",
      "https://www.facebook.com/dataintuitionist/",
      "https://t.me/dataintuitionist",
      "https://medium.com/@ahmad.iiitk",
    ],
    email: "ahmad.iiitk@gmail.com",
    description: greeting.subTitle,
  },
};
