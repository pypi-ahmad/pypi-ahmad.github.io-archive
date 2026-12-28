/**
 * Verifies the static HTML Astro emits: every route has its own head metadata and one island.
 * Needs `npm run build` first; skipped when dist/ does not exist.
 */
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { notFoundRoute, routes, SITE_URL } from "../routes";

const decode = (text) => text.replaceAll("&amp;", "&").replaceAll("&#39;", "'").replaceAll("&quot;", '"');
const tag = (html, pattern) => decode(html.match(pattern)?.[1] ?? "");
const pages = [
  ...routes.map((route) => ({ ...route, file: `dist/${route.slug ? `${route.slug}/` : ""}index.html` })),
  { ...notFoundRoute, file: "dist/404.html" },
];

describe.skipIf(!existsSync("dist"))("emitted pages", () => {
  it.each(pages)("$file has route-specific metadata and one island", (route) => {
    const html = readFileSync(route.file, "utf8");
    expect(tag(html, /<title>([^<]*)<\/title>/)).toBe(route.title);
    expect(tag(html, /<meta name="description" content="([^"]*)"/)).toBe(route.description);
    expect(tag(html, /<meta name="robots" content="([^"]*)"/)).toBe(route.noindex ? "noindex, nofollow" : "index, follow");
    expect(tag(html, /<link rel="canonical" href="([^"]*)"/)).toBe(route.path === undefined ? "" : `${SITE_URL}${route.path}`);
    expect(tag(html, /<meta property="og:title" content="([^"]*)"/)).toBe(route.title);
    expect(tag(html, /<meta name="twitter:description" content="([^"]*)"/)).toBe(route.description);
    expect(JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@type"]).toBe("ProfilePage");
    expect(html.match(/<astro-island /g)).toHaveLength(1);
    expect(html).toContain(`&quot;page&quot;:[0,&quot;${route.page}&quot;]`);
    expect(html).toContain("<noscript>");
    expect(html).toContain('aria-label="Loading page"');
    expect(html).toMatch(/rel="preload" href="\/_astro\/MonaSans-Variable\.[^"]+\.woff2"/);
  });

  it("gives every indexable page except the home aliases its own title", () => {
    const titles = routes.filter((route) => !route.noindex && route.path !== "/").map((route) => route.title);
    expect(new Set(titles).size).toBe(titles.length);
  });
});
