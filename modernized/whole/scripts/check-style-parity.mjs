// Computed-style regression check for refactors that must not change the look.
//   node scripts/check-style-parity.mjs snapshot out.json [--base-url URL]
//   node scripts/check-style-parity.mjs compare before.json after.json
// Snapshots every element's resolved colours, border, radius, shadow, type and box on each route,
// in light and dark. Transitions and animations are frozen so values are final, not mid-flight.
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";

const [mode, first, second] = process.argv.slice(2);
const baseIndex = process.argv.indexOf("--base-url");
const base = baseIndex < 0 ? "http://127.0.0.1:4173" : process.argv[baseIndex + 1];
const routes = ["/home", "/experience", "/projects", "/skills", "/fde", "/education", "/study-resources", "/github", "/contact", "/definitely-not-a-page"];
const props = [
  "color", "backgroundColor", "backgroundImage", "borderTopWidth", "borderTopStyle", "borderTopColor",
  "borderBottomWidth", "borderBottomColor", "borderRadius", "boxShadow", "fontFamily", "fontSize",
  "fontWeight", "opacity", "textDecorationLine", "display",
];

async function snapshot() {
  const browser = await chromium.launch();
  const result = {};
  try {
    for (const theme of ["light", "dark"]) {
      const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
      await context.addInitScript((mode) => localStorage.setItem("theme", mode), theme);
      const page = await context.newPage();
      for (const route of routes) {
        await page.goto(base + route, { waitUntil: "networkidle" });
        await page.locator("main h1, main h2").first().waitFor();
        await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important}" });
        await page.waitForTimeout(300);
        result[`${theme} ${route}`] = await page.evaluate((props) => {
          const rows = [];
          const walk = (node, path) => {
            if (["SCRIPT", "STYLE", "NOSCRIPT", "LINK", "META", "TITLE"].includes(node.tagName)) return;
            const css = getComputedStyle(node);
            const rect = node.getBoundingClientRect();
            rows.push({
              path,
              tag: node.tagName.toLowerCase(),
              label: node.id || String(node.getAttribute("class") || "").split(/\s+/)[0],
              rect: [rect.x, rect.y, rect.width, rect.height].map((value) => Math.round(value)),
              css: Object.fromEntries(props.map((prop) => [prop, css[prop]])),
            });
            [...node.children].forEach((child, index) => walk(child, `${path}/${index}`));
          };
          walk(document.body, "body");
          return rows;
        }, props);
      }
      await context.close();
    }
  } finally {
    await browser.close();
  }
  return result;
}

function compare(before, after) {
  const problems = [];
  for (const key of Object.keys(before)) {
    const a = before[key];
    const b = after[key];
    if (!b) { problems.push(`${key}: missing`); continue; }
    if (a.length !== b.length) problems.push(`${key}: ${a.length} elements before, ${b.length} after`);
    for (let i = 0; i < Math.min(a.length, b.length); i++) {
      if (a[i].path !== b[i].path || a[i].tag !== b[i].tag) {
        problems.push(`${key}: structure differs at ${a[i].path} <${a[i].tag}> vs ${b[i].path} <${b[i].tag}>`);
        break;
      }
      const diffs = Object.keys(a[i].css).filter((prop) => a[i].css[prop] !== b[i].css[prop]);
      if (diffs.length) problems.push(`${key} ${a[i].path} <${a[i].tag}.${a[i].label}> ${diffs.map((prop) => `${prop}: ${a[i].css[prop]} -> ${b[i].css[prop]}`).join("; ")}`);
      else if (a[i].rect.some((value, index) => Math.abs(value - b[i].rect[index]) > 1)) problems.push(`${key} ${a[i].path} <${a[i].tag}.${a[i].label}> box ${a[i].rect} -> ${b[i].rect}`);
    }
  }
  return problems;
}

if (mode === "snapshot") {
  writeFileSync(first, JSON.stringify(await snapshot()));
  console.log(`Snapshot written: ${first}`);
} else if (mode === "compare") {
  const problems = compare(JSON.parse(readFileSync(first, "utf8")), JSON.parse(readFileSync(second, "utf8")));
  problems.slice(0, 60).forEach((problem) => console.log(problem.slice(0, 400)));
  assert.equal(problems.length, 0, `${problems.length} style differences`);
  console.log("PASS: computed styles and boxes are identical on every route, light and dark.");
} else {
  console.log("usage: snapshot <out.json> | compare <before.json> <after.json>");
  process.exit(2);
}
