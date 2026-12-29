import assert from "node:assert/strict";
import { chromium } from "playwright";

const baseIndex = process.argv.indexOf("--base-url");
if (baseIndex >= 0 && !process.argv[baseIndex + 1]) throw new Error("--base-url requires a URL");
const bases = baseIndex >= 0 ? [process.argv[baseIndex + 1]] : ["http://127.0.0.1:4173"];
const browser = await chromium.launch();
const contactChunk = /ContactComponent[^/]*\.(?:jsx|js)(?:\?|$)/;

try {
  for (const base of bases) {
    {
      const page = await browser.newPage({ reducedMotion: "reduce" });
      // Hold the lazy page chunk so the loading state is exercised without changing app code.
      const gate = Promise.withResolvers();
      await page.route(contactChunk, async route => { await gate.promise; await route.continue(); });
      await page.goto(`${base}/contact`, { waitUntil: "domcontentloaded" });
      await page.getByRole("main", { name: "Loading page" }).waitFor();
      assert.equal(await page.locator(".contact-hero").count(), 0, "page content waits for its chunk");
      gate.resolve();
      await page.locator(".contact-hero h1").waitFor();
      assert.equal(await page.getByRole("main", { name: "Loading page" }).count(), 0, "loading state is replaced");
      await page.close();
    }

    const page = await browser.newPage();
    await page.route(contactChunk, route => route.abort());
    await page.goto(`${base}/contact`);
    const heading = page.getByRole("heading", { name: "Unable to display this page" });
    await heading.waitFor();
    assert.ok(await heading.evaluate(node => node === document.activeElement));
    assert.equal(await page.getByRole("main", { name: "Unable to display this page" }).count(), 1);
    const refresh = page.getByRole("button", { name: "Refresh page" });
    const cdp = await page.context().newCDPSession(page);
    for (const scenario of ["normal", "reduced", "forced", "contrast", "transparency"]) {
      await cdp.send("Emulation.setEmulatedMedia", { features: [
        { name: "prefers-reduced-motion", value: ["reduced", "contrast", "transparency"].includes(scenario) ? "reduce" : "no-preference" },
        { name: "forced-colors", value: scenario === "forced" ? "active" : "none" },
        { name: "prefers-contrast", value: scenario === "contrast" ? "more" : "no-preference" },
        { name: "prefers-reduced-transparency", value: scenario === "transparency" ? "reduce" : "no-preference" },
      ] });
      await refresh.hover();
      await page.mouse.down();
      await page.waitForTimeout(180);
      const pressed = await refresh.evaluate(node => ({ scale: new DOMMatrixReadOnly(getComputedStyle(node).transform).a, opacity: Number(getComputedStyle(node).opacity) }));
      assert.equal(pressed.scale, scenario === "normal" ? 0.98 : 1, `${base} ${scenario}: press scale`);
      assert.equal(pressed.opacity, scenario === "reduced" ? 0.88 : 1);
      await page.mouse.move(0, 0);
      await page.mouse.up();
      await page.waitForTimeout(180);
      assert.ok(await refresh.evaluate(node => getComputedStyle(node).transform === "none" && getComputedStyle(node).opacity === "1"));
    }
    await page.emulateMedia({ reducedMotion: "no-preference", forcedColors: "none" });
    await cdp.send("Emulation.setEmulatedMedia", { features: [] });
    await cdp.send("Animation.enable");
    await cdp.send("Animation.setPlaybackRate", { playbackRate: 0.1 });
    await refresh.hover();
    await page.mouse.down();
    await page.waitForTimeout(100);
    const slowScale = await refresh.evaluate(node => new DOMMatrixReadOnly(getComputedStyle(node).transform).a);
    assert.ok(slowScale > 0.98 && slowScale < 1, "Slowed press interpolates rather than jumping");
    await page.mouse.move(0, 0);
    await page.mouse.up();
    await cdp.send("Animation.setPlaybackRate", { playbackRate: 1 });
    await page.waitForFunction(node => getComputedStyle(node).transform === "none", await refresh.elementHandle());
    await page.keyboard.press("Tab");
    await refresh.focus();
    assert.ok(await refresh.evaluate(node => node.matches(":focus-visible") && getComputedStyle(node).transitionDuration === "0s"));
    await page.unroute(contactChunk);
    await Promise.all([page.waitForNavigation(), page.keyboard.press("Enter")]);
    await page.locator(".contact-hero h1").waitFor();
    await page.close();
    console.log(`PASS: ${base}: loading state, error orientation, Refresh feedback and real reload recovery.`);
  }
} finally {
  await browser.close();
}
