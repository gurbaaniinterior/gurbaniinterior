import assert from 'node:assert/strict';
/* global document, window, innerWidth, navigator */
import { chromium } from 'playwright';
import { readFile, writeFile } from 'node:fs/promises';
const b = await chromium.launch({ channel: 'msedge', headless: true });
const c = await b.newContext();
await c.addInitScript(() =>
  Object.defineProperty(navigator, 'share', {
    value: undefined,
    configurable: true,
  }),
);
const p = await c.newPage();
await p.goto('http://localhost:4321/sitemap/');
const routes = await p
  .locator('.sitemap-list a')
  .evaluateAll((a) => a.map((x) => x.getAttribute('href')));
const checks = [];
const axe = await readFile('node_modules/axe-core/axe.min.js', 'utf8');
for (const route of ['/', ...routes, '/missing-page/']) {
  for (const width of [320, 768, 1440]) {
    await p.setViewportSize({ width, height: 900 });
    const response = await p.goto('http://localhost:4321' + route);
    await p.evaluate(axe);
    const result = await p.evaluate(async () => ({
      overflow: document.documentElement.scrollWidth > innerWidth,
      h1: document.querySelectorAll('h1').length,
      violations: (await window.axe.run()).violations.map((v) => ({
        id: v.id,
        impact: v.impact,
      })),
    }));
    checks.push({ route, width, status: response.status(), ...result });
  }
}
await p.setViewportSize({ width: 390, height: 844 });
await p.goto('http://localhost:4321/');
await p.locator('[data-story]').first().click();
await p.evaluate(axe);
const storyAxe = await p.evaluate(async () =>
  (await window.axe.run()).violations.map((v) => ({
    id: v.id,
    impact: v.impact,
  })),
);
await p.keyboard.press('Escape');
await p.locator('[data-gallery="1"]').first().click();
await p.waitForTimeout(600);
const slide = await p.locator('[data-position]').first().textContent();
await p.locator('[data-share]').first().click();
const whatsapp = await p.locator('#utility a').getAttribute('href');
await p.keyboard.press('Escape');
await writeFile(
  'docs/phase1b-qa/routes.json',
  JSON.stringify(
    { checks, storyAxe, carouselSlide: slide, whatsappLink: whatsapp },
    null,
    2,
  ),
);
assert.ok(
  checks.every(
    (x) =>
      !x.overflow &&
      x.h1 === 1 &&
      x.violations.length === 0 &&
      x.status === (x.route === '/missing-page/' ? 404 : 200),
  ),
);
assert.equal(storyAxe.length, 0);
assert.equal(slide, '2');
assert.ok(whatsapp.startsWith('https://wa.me/'));
await b.close();
console.log(
  JSON.stringify({
    checks: checks.length,
    failures: checks.filter(
      (x) =>
        x.overflow ||
        x.h1 !== 1 ||
        x.violations.length ||
        x.status !== (x.route === '/missing-page/' ? 404 : 200),
    ),
    storyAxe,
    slide,
  }),
);
