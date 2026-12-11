import { spawnSync } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
const run = (args) => {
  const r = spawnSync(
    process.execPath,
    [
      'node_modules/wrangler/bin/wrangler.js',
      ...args,
      '--config',
      'wrangler.local.jsonc',
    ],
    {
      stdio: 'inherit',
      env: {
        ...process.env,
        WRANGLER_SEND_METRICS: 'false',
        WRANGLER_LOG_PATH: '.tmp/wrangler-logs/',
      },
    },
  );
  if (r.status !== 0) throw new Error('Local fixture setup failed');
};
await mkdir('.tmp', { recursive: true });
await writeFile('.tmp/foundation-fixture.txt', 'r2-local-ok');
run([
  'd1',
  'execute',
  'gurbani-local',
  '--local',
  '--file=migrations/0001_foundation.sql',
]);
run([
  'r2',
  'object',
  'put',
  'gurbani-local-media/foundation-fixture.txt',
  '--local',
  '--file=.tmp/foundation-fixture.txt',
]);
