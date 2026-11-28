import { Hono } from 'hono';
type Bindings = {
  DB: D1Database;
  MEDIA: R2Bucket;
  ASSETS: Fetcher;
  APP_ENV: string;
};
const app = new Hono<{ Bindings: Bindings }>();
app.use('*', async (c, next) => {
  await next();
  c.header('X-Content-Type-Options', 'nosniff');
  c.header('Cache-Control', 'no-store');
  c.header(
    'Content-Security-Policy',
    "default-src 'none'; frame-ancestors 'none'; base-uri 'none'",
  );
});
// No local authentication bypass: admin is unavailable until verified Access JWTs exist.
app.all('/admin/*', (c) => c.json({ error: 'Admin not implemented' }, 403));
app.get('/api/health', (c) => c.json({ phase: 0, status: 'ok' }));
app.get('/api/local-proof', async (c) => {
  const host = new URL(c.req.url).hostname;
  if (c.env.APP_ENV !== 'local' || !['127.0.0.1', 'localhost'].includes(host))
    return c.notFound();
  const row = await c.env.DB.prepare(
    'SELECT value FROM foundation_probe WHERE id = ?',
  )
    .bind('fixture')
    .first<{ value: string }>();
  const obj = await c.env.MEDIA.get('foundation-fixture.txt');
  return c.json({
    database: row?.value ?? null,
    object: obj ? await obj.text() : null,
  });
});
app.notFound((c) => c.json({ error: 'Not found' }, 404));
export default app;
