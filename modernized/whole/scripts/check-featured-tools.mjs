import assert from "node:assert/strict";
import { chromium } from "playwright";
import axe from "axe-core";
// The install-and-try panels now live inside the GroundMark and DocLayout case studies on /projects.
const base = process.env.PORTFOLIO_URL || "http://127.0.0.1:4173";
const browser = await chromium.launch();
try {
  for (const width of [320, 390, 1440]) for (const theme of ["light", "dark"]) {
    const context = await browser.newContext({ viewport: { width, height: 1000 }, reducedMotion: "reduce", permissions: ["clipboard-read", "clipboard-write"] });
    const page = await context.newPage();
    await page.addInitScript(mode => localStorage.setItem("theme", mode), theme);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    for (const id of ["groundmark", "doclayout"]) {
      await page.goto(`${base}/projects#${id}`);
      await page.reload(); // a hash-only goto keeps the previous document, including its clipboard stub
      const study = page.locator(`details[data-case-study-for="${id}"]`);
      await study.waitFor();
      await page.waitForFunction(id => document.activeElement?.id === id, id);
      assert.ok(await study.evaluate(node => node.open), `${id}: the linked case study opens`);
      const setup = study.locator(".featured-tool__setup");
      await setup.scrollIntoViewIfNeeded();
      assert.ok(await setup.locator(".featured-tool__command").count() > 0, `${id}: install commands render`);
      for (const button of await setup.getByRole("button").all()) {
        await button.focus();
        await page.keyboard.press("Enter");
        const expected = await button.locator("..").locator("..").locator("code").textContent();
        const copied = await page.evaluate(() => navigator.clipboard.readText());
        assert.equal(copied.replace(/\r\n/g, "\n"), expected, `${id}: Copy puts the shown command on the clipboard`);
        const box = await button.boundingBox();
        assert.ok(box.x >= 0 && box.x + box.width <= width && box.height >= 44, `${id}: Copy button fits and is 44px tall`);
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${id}: no horizontal scroll`);
      await page.addScriptTag({ content: axe.source });
      assert.deepEqual(await page.evaluate(async id => (await window.axe.run(`details[data-case-study-for="${id}"]`)).violations, id), [], `${id}: accessibility`);
      await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => { throw new Error("denied"); } } }));
      await setup.getByRole("button").first().click();
      assert.ok(await setup.getByText("Copy unavailable. Select and copy the command below.").first().isVisible(), `${id}: a failed copy explains what to do`);
    }
    assert.deepEqual(errors, []);
    await context.close();
    console.log(`${width}px ${theme}: install panels, clipboard, fit and accessibility passed`);
  }
} finally {
  await browser.close();
}
