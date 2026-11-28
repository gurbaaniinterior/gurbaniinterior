import test from 'node:test';
import assert from 'node:assert/strict';
import {
  assertBudget,
  hashFile,
  outsideCheckout,
} from '../scripts/media-lib.mjs';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
test('storage rejects over-budget and malformed measurements', () => {
  assert.equal(assertBudget(7_000_000_000, 1_000_000_000), 8_000_000_000);
  for (const args of [
    [8_000_000_000, 1],
    [-1, 0],
    [NaN, 10],
    [0, 0.5],
  ])
    assert.throws(() => assertBudget(...args));
});
test('content hashes detect exact duplicates independently of names', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'gurbani-hash-'));
  try {
    await writeFile(path.join(dir, 'a'), 'synthetic');
    await writeFile(path.join(dir, 'b'), 'synthetic');
    assert.equal(
      await hashFile(path.join(dir, 'a')),
      await hashFile(path.join(dir, 'b')),
    );
    await writeFile(path.join(dir, 'b'), 'changed');
    assert.notEqual(
      await hashFile(path.join(dir, 'a')),
      await hashFile(path.join(dir, 'b')),
    );
  } finally {
    await rm(dir, { recursive: true });
  }
});
test('original media cannot be placed in checkout', async () => {
  await assert.rejects(outsideCheckout(process.cwd()), /outside the checkout/);
});
test('preflight fails closed on stale/invalid inventory and missing approval', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'gurbani-budget-'));
  try {
    const manifest = path.join(dir, 'manifest.json');
    const inventory = path.join(dir, 'inventory.json');
    await writeFile(
      manifest,
      JSON.stringify({ media: [], uploadApproved: true, totalBytes: 0 }),
    );
    for (const measuredAt of [
      'invalid',
      new Date(Date.now() - 7_200_000).toISOString(),
    ]) {
      await writeFile(
        inventory,
        JSON.stringify({ measuredAt, totalAccountBytes: 0 }),
      );
      const result = spawnSync(
        process.execPath,
        ['scripts/storage-preflight.mjs', manifest, inventory],
        { encoding: 'utf8' },
      );
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, /Inventory must/);
    }
    await writeFile(
      inventory,
      JSON.stringify({
        measuredAt: new Date().toISOString(),
        totalAccountBytes: 0,
      }),
    );
    await writeFile(
      manifest,
      JSON.stringify({ media: [], uploadApproved: false, totalBytes: 0 }),
    );
    const result = spawnSync(
      process.execPath,
      ['scripts/storage-preflight.mjs', manifest, inventory],
      { encoding: 'utf8' },
    );
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /explicit upload approval/);
  } finally {
    await rm(dir, { recursive: true });
  }
});
