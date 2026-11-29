import { chromium } from 'playwright';
import lighthouse from 'lighthouse';
import { writeFile } from 'node:fs/promises';
const browser = await chromium.launch({
  channel: 'msedge',
  headless: true,
  args: ['--remote-debugging-port=9223'],
});
try {
  for (let i = 1; i <= 3; i++) {
    const r = await lighthouse('http://localhost:4321/', {
      port: 9223,
      output: 'json',
      logLevel: 'error',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    });
    await writeFile(`docs/phase1d-qa/lighthouse-mobile-${i}.json`, r.report);
    console.log(
      JSON.stringify({
        run: i,
        scores: Object.fromEntries(
          Object.entries(r.lhr.categories).map(([k, v]) => [k, v.score * 100]),
        ),
        lcp: r.lhr.audits['largest-contentful-paint'].numericValue,
        cls: r.lhr.audits['cumulative-layout-shift'].numericValue,
        tbt: r.lhr.audits['total-blocking-time'].numericValue,
        bytes: r.lhr.audits['total-byte-weight'].numericValue,
      }),
    );
  }
} finally {
  await browser.close();
}
