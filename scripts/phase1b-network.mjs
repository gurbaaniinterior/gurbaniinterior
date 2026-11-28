/* global performance */
import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
const b = await chromium.launch({ channel: 'msedge', headless: true });
const results = [];
for (const width of [390, 1440]) {
  const c = await b.newContext({
    viewport: { width, height: 900 },
    deviceScaleFactor: width === 390 ? 2 : 1,
  });
  const p = await c.newPage();
  await p.goto('http://localhost:4321/');
  await p.waitForTimeout(1500);
  results.push({
    width,
    ...(await p.evaluate(() => {
      const entries = performance.getEntriesByType('resource');
      const doc = performance.getEntriesByType('navigation')[0];
      return {
        transferBytes: entries.reduce(
          (n, e) => n + e.transferSize,
          doc.transferSize,
        ),
        requests: entries.map((e) => ({
          url: e.name,
          transfer: e.transferSize,
          encoded: e.encodedBodySize,
        })),
        documentTransfer: doc.transferSize,
      };
    })),
  });
  await c.close();
}
await writeFile(
  'docs/phase1b-qa/network.json',
  JSON.stringify(results, null, 2),
);
await b.close();
console.log(
  JSON.stringify(
    results.map((x) => ({ width: x.width, transferBytes: x.transferBytes })),
  ),
);
