/**
 * Route table contract: every URL the site serves has one entry with unique
 * metadata, a component PageShell can load, and a place in the sitemap.
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { navItems, notFoundRoute, routeFor, routes, SITE_URL } from "../routes";
import { pages } from "../shell/PageShell";

const sitemap = readFileSync("public/sitemap.xml", "utf8");

describe("route table", () => {
  it("serves the ten portfolio URLs plus /home and /splash", () => {
    expect(routes.map((route) => route.slug ?? "(root)").sort()).toEqual(
      ["(root)", "contact", "education", "experience", "fde", "github", "home", "projects", "skills", "splash", "study-resources"].sort(),
    );
  });

  it("has unique slugs", () => {
    const slugs = routes.map((route) => route.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it.each([...routes, notFoundRoute])("gives $page real metadata and a loadable page", (route) => {
    expect(route.title).toContain("Ahmad Mujtaba");
    expect(route.description.length).toBeGreaterThan(20);
    expect(pages[route.page]).toBeDefined();
  });

  it("makes /home and / one canonical document", () => {
    expect(routes.find((route) => route.slug === "home").path).toBe("/");
    expect(routes.find((route) => route.slug === undefined).path).toBe("/");
  });

  it("keeps the 404 page out of search and without a canonical URL", () => {
    expect(notFoundRoute.noindex).toBe(true);
    expect(notFoundRoute.path).toBeUndefined();
  });

  it("lists every indexable path in the sitemap", () => {
    const indexable = new Set(routes.filter((route) => !route.noindex).map((route) => route.path));
    for (const path of indexable) {
      expect(sitemap).toContain(`<loc>${SITE_URL}${path === "/" ? "/" : path}</loc>`);
    }
  });

  it("builds the header menu from the table, in order", () => {
    expect(navItems).toEqual([
      ["/home", "Home"],
      ["/experience", "Experience"],
      ["/projects", "Projects"],
      ["/skills", "Skills"],
      ["/fde", "FDE"],
      ["/education", "Education and certifications"],
      ["/study-resources", "Exam prep"],
      ["/github", "GitHub"],
      ["/contact", "Contact"],
    ]);
  });

  it("finds the route that serves a URL path", () => {
    expect(routeFor("/").page).toBe("home");
    expect(routeFor("/experience/").slug).toBe("experience");
    expect(routeFor("/github")).toBe(routes.find((route) => route.slug === "github"));
    expect(routeFor("/nope")).toBeUndefined();
  });
});
