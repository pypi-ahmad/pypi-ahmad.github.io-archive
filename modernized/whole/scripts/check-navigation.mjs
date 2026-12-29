// Browser check for what the Astro port changed: routes are separate documents, so verify
// cross-page links, in-page GitHub tabs, case-study fragments, theme persistence and the 404 page.
// Usage: serve dist (npm run preview) then `node scripts/check-navigation.mjs [--base-url URL]`.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const baseIndex = process.argv.indexOf("--base-url");
const base = baseIndex < 0 ? "http://127.0.0.1:4173" : process.argv[baseIndex + 1];
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
const problems = [];
page.on("pageerror", (error) => problems.push(`pageerror: ${error.message}`));
page.on("console", (message) => message.type() === "error" && problems.push(`console: ${message.text()}`));
// Navigating away aborts in-flight image loads; only other failures matter.
page.on("requestfailed", (request) => request.failure()?.errorText !== "net::ERR_ABORTED" && problems.push(`request failed: ${request.url()}`));

const path = () => new URL(page.url()).pathname.replace(/\/$/, "") || "/";
const h1 = () => page.getByRole("heading", { level: 1 }).first();

async function revealNav(page, link) {
  if (await link.isVisible()) return;
  for (const name of ["Toggle navigation menu", "More"]) {
    const control = page.getByRole("button", { name, exact: true });
    if (await control.isVisible()) await control.click();
    if (await link.isVisible()) return;
  }
}

try {
  // 1. Every header link is a real navigation to its own document.
  await page.goto(`${base}/home`);
  await h1().waitFor();
  const links = await page.locator("nav a, header a").evaluateAll((nodes) =>
    [...new Set(nodes.map((node) => node.getAttribute("href")).filter((href) => href?.startsWith("/")))],
  );
  assert.ok(links.length >= 8, `header exposes the eight route links, found ${links.join(", ")}`);
  for (const href of links) {
    await page.goto(`${base}/home`);
    await h1().waitFor();
    const target = page.locator(`header a[href="${href}"], nav a[href="${href}"]`).first();
    await revealNav(page, target);
    await target.click();
    await page.waitForURL((url) => url.pathname.replace(/\/$/, "") === href);
    await page.locator("main h1, main h2").first().waitFor();
    assert.equal(await page.title().then((title) => title.length > 0), true, `${href} has a title`);
  }

  // 2. Theme choice survives a document navigation.
  await page.goto(`${base}/home`);
  await h1().waitFor();
  await page.evaluate(() => localStorage.setItem("theme", "dark"));
  await page.goto(`${base}/skills`);
  await page.locator("main h1").waitFor();
  assert.equal(await page.evaluate(() => localStorage.getItem("theme")), "dark");
  const darkBackground = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.evaluate(() => localStorage.setItem("theme", "light"));
  await page.goto(`${base}/skills`);
  await page.locator("main h1").waitFor();
  assert.notEqual(await page.evaluate(() => getComputedStyle(document.body).backgroundColor), darkBackground, "light and dark differ");

  // 3. GitHub tabs change the query string in place: same document, no reload.
  await page.goto(`${base}/github`);
  await page.locator(".gh-view-nav").waitFor();
  await page.evaluate(() => { window.__sameDocument = true; });
  await page.getByRole("link", { name: "Activity", exact: true }).click();
  await page.waitForURL((url) => url.searchParams.get("tab") === "activity");
  assert.equal(await page.evaluate(() => window.__sameDocument), true, "tab change reused the document");
  assert.equal(await page.getByRole("link", { name: "Activity", exact: true }).getAttribute("aria-current"), "page");
  await page.goBack();
  await page.waitForURL((url) => !url.searchParams.get("tab") || url.searchParams.get("tab") === "overview");
  assert.equal(await page.evaluate(() => window.__sameDocument), true, "Back stayed in the document");

  // 4. A case-study fragment opens its disclosure and focuses the heading, on /projects and /experience.
  for (const route of ["projects", "experience"]) {
    await page.goto(`${base}/${route}`);
    await page.locator("[data-case-study-heading]").first().waitFor({ state: "attached" });
    const id = await page.locator("[data-case-study-heading]").first().getAttribute("id");
    await page.goto(`${base}/${route}#${id}`);
    await page.waitForFunction((target) => document.activeElement?.id === target, id);
    assert.equal(await page.locator(`details[data-case-study-for="${id}"]`).evaluate((node) => node.open), true, `${route}#${id} opens`);
  }

  const before404 = problems.length;
  // 5. The static 404 renders the not-found page and stays out of search.
  const response = await page.goto(`${base}/definitely-not-a-page`);
  assert.equal(response.status(), 404);
  await h1().waitFor();
  assert.equal(await page.locator("meta[name=robots]").getAttribute("content"), "noindex, nofollow");
  assert.equal(await page.locator("link[rel=canonical]").count(), 0);
  problems.splice(before404); // the 404 response itself is logged by the browser
} finally {
  await browser.close();
}

assert.deepEqual(problems.filter((problem) => !problem.includes("google-analytics")), [], "no page or console errors");
console.log("PASS: cross-page links, theme persistence, in-page GitHub tabs, case-study fragments and 404.");
