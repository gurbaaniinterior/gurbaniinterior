import assert from 'node:assert/strict';
process.env.WRANGLER_LOG_PATH = '.tmp/wrangler-logs/';
process.env.WRANGLER_SEND_METRICS = 'false';
const { unstable_dev } = await import('wrangler');
// All bindings are local. Never add remote:true or real resource IDs here.
const worker = await unstable_dev('worker/index.ts', {
  config: 'wrangler.local.jsonc',
  local: true,
  persist: true,
  persistTo: '.wrangler/state',
  ip: '127.0.0.1',
  experimental: {
    disableExperimentalWarning: true,
    disableDevRegistry: true,
    watch: false,
  },
});
try {
  const request = (pathname) =>
    worker.fetch(`http://127.0.0.1:${worker.port}${pathname}`);
  // Wrangler local state is populated by scripts/seed-poc.mjs before this test.
  const health = await request('/api/health');
  assert.equal(health.status, 200);
  assert.equal((await health.json()).phase, 0);
  const proof = await request('/api/local-proof');
  assert.equal(proof.status, 200);
  assert.deepEqual(await proof.json(), {
    database: 'd1-local-ok',
    object: 'r2-local-ok',
  });
  const admin = await request('/admin/');
  assert.equal(admin.status, 403);
  const missing = await request('/api/missing');
  assert.equal(missing.status, 404);
  const page = await request('/');
  assert.equal(page.status, 200);
  assert.equal(page.headers.get('X-Robots-Tag'), 'noindex, nofollow');
  assert.match(
    page.headers.get('Content-Security-Policy'),
    /frame-ancestors 'none'/,
  );
  const html = await page.text();
  assert.match(html, /noindex,nofollow/);
  // The static Astro frontend now has progressive client-side interactions.
  // Require crawlable content rather than the obsolete Phase 0 zero-script rule.
  assert.match(html, /<main\b/);
  assert.match(html, /<h1\b/);
  console.log(
    'PASS: crawlable static HTML; Hono health; local D1 read; local R2 read; admin denied; unknown API 404.',
  );
} finally {
  await worker.stop();
}
