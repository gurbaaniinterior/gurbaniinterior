import assert from 'node:assert/strict';
/* global document, window, innerWidth */
import { chromium } from 'playwright';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
await mkdir('docs/phase1b-qa/screenshots', { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const context = await browser.newContext();
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text());
});
const axe = await readFile('node_modules/axe-core/axe.min.js', 'utf8');
async function loadBelowFold() {
  await page.evaluate(async () => {
    for (const img of document.images) {
      img.loading = 'eager';
    }
    await Promise.all(
      [...document.images].map((img) => img.decode().catch(() => {})),
    );
  });
}
const widths = [320, 360, 390, 430, 768, 1024, 1440, 1920];
const responsive = [];
const accessibility = [];
for (const width of widths) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto('http://localhost:4321/');
  await page.waitForTimeout(900);
  const result = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > innerWidth,
    headings: document.querySelectorAll('h1').length,
    images: [...document.images]
      .filter((i) => i.complete && i.naturalWidth === 0)
      .map((i) => i.src),
  }));
  responsive.push({ width, ...result });
  if (width === 390 || width === 1440) {
    await loadBelowFold();
    await page.screenshot({
      path: `docs/phase1b-qa/screenshots/${width === 390 ? 'mobile' : 'desktop'}-home.png`,
      fullPage: width !== 390,
    });
    await page.evaluate(axe);
    accessibility.push({
      page: 'home',
      width,
      ...(await page.evaluate(async () => {
        const r = await window.axe.run();
        return {
          violations: r.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            nodes: v.nodes.map((n) => ({
              target: n.target,
              summary: n.failureSummary,
            })),
          })),
        };
      })),
    });
  }
}
await page.setViewportSize({ width: 390, height: 844 });
await page.goto('http://localhost:4321/');
await page.locator('[data-story]').first().click();
await page.waitForTimeout(300);
await loadBelowFold();
await page.screenshot({ path: 'docs/phase1b-qa/screenshots/mobile-story.png' });
await page.locator('[data-pause]').click();
await page.keyboard.press('ArrowRight');
const storyTitle = await page.locator('#viewer-caption').textContent();
await page.keyboard.press('Escape');
const restored = await page
  .locator('[data-story]')
  .first()
  .evaluate((el) => el === document.activeElement);
await page.locator('[data-reels]').click();
await loadBelowFold();
await page.screenshot({ path: 'docs/phase1b-qa/screenshots/mobile-reels.png' });
await page.keyboard.press('Escape');
await page.locator('.project').first().scrollIntoViewIfNeeded();
await loadBelowFold();
await page.screenshot({ path: 'docs/phase1b-qa/screenshots/mobile-feed.png' });
await page.locator('[data-save]').first().click();
await page.locator('[data-like]').first().click();
await page.reload();
const saved = await page
  .locator('[data-save]')
  .first()
  .getAttribute('aria-pressed');
await page.goto('http://localhost:4321/saved-designs/');
const visibleSaved = await page
  .locator('[data-saved-list] article:visible')
  .count();
await page.goto('http://localhost:4321/work/');
await page.locator('[data-comment]').first().click();
const comments = await page.locator('#utility').getAttribute('open');
await page.keyboard.press('Escape');
await page.locator('[data-share]').first().click();
await page.waitForTimeout(300);
if (await page.locator('#utility').isVisible())
  await page.keyboard.press('Escape');
for (const [route, name] of [
  ['/work/', 'desktop-gallery'],
  ['/projects/the-quiet-residence/', 'project'],
  ['/online-interior-design-consultation/', 'consultation'],
]) {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('http://localhost:4321' + route);
  await page.waitForTimeout(400);
  await loadBelowFold();
  await page.screenshot({
    path: `docs/phase1b-qa/screenshots/${name}.png`,
    fullPage: true,
  });
  await page.evaluate(axe);
  accessibility.push({
    page: route,
    width: 1440,
    ...(await page.evaluate(async () => {
      const r = await window.axe.run();
      return {
        violations: r.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.map((n) => ({
            target: n.target,
            summary: n.failureSummary,
          })),
        })),
      };
    })),
  });
}
await page.emulateMedia({ reducedMotion: 'reduce' });
await page.setViewportSize({ width: 320, height: 800 });
await page.goto('http://localhost:4321/');
const reducedOverflow = await page.evaluate(
  () => document.documentElement.scrollWidth > innerWidth,
);
const routes = await page
  .locator('a[href^="/"]')
  .evaluateAll((a) => [
    ...new Set(a.map((el) => el.getAttribute('href').split('?')[0])),
  ]);
const links = [];
for (const route of routes) {
  const res = await context.request.get('http://localhost:4321' + route);
  links.push({ route, status: res.status() });
}
await writeFile(
  'docs/phase1b-qa/results.json',
  JSON.stringify(
    {
      responsive,
      accessibility,
      errors: [...new Set(errors)],
      interactions: {
        storyTitle,
        focusRestored: restored,
        savedAfterReload: saved,
        visibleSaved,
        commentDialogOpened: comments !== null,
        reducedOverflow,
      },
      links,
    },
    null,
    2,
  ),
);
const fs = await import('node:fs/promises');
const files = await fs.readdir('dist/_astro');
const bundles = [];
for (const f of files) {
  const b = await readFile(path.join('dist/_astro', f));
  bundles.push({ file: f, bytes: b.length, gzip: gzipSync(b).length });
}
await writeFile(
  'docs/phase1b-qa/bundles.json',
  JSON.stringify(bundles, null, 2),
);
assert.ok(
  responsive.every(
    (r) => !r.overflow && r.headings === 1 && r.images.length === 0,
  ),
);
assert.ok(accessibility.every((r) => r.violations.length === 0));
assert.equal(errors.length, 0);
assert.equal(saved, 'true');
assert.equal(visibleSaved, 1);
assert.equal(restored, true);
assert.ok(links.every((l) => l.status === 200));
await browser.close();
console.log(
  JSON.stringify({
    responsive,
    accessibility: accessibility.map((x) => ({
      page: x.page,
      width: x.width,
      violations: x.violations.map((v) => v.id),
    })),
    errors: [...new Set(errors)],
    saved,
    visibleSaved,
    restored,
  }),
);
