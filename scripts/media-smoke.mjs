import sharp from 'sharp';
import { spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, writeFile, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { hashFile } from './media-lib.mjs';
const base = await mkdtemp(path.join(tmpdir(), 'gurbani-media-proof-'));
const input = path.join(base, 'originals');
const output = path.join(base, 'derivatives');
await mkdir(input);
await mkdir(output);
const image = path.join(input, 'synthetic.jpg');
await sharp({
  create: { width: 1600, height: 1200, channels: 3, background: '#d7c9b5' },
})
  .jpeg()
  .toFile(image);
const imageHash = await hashFile(image);
const ledger = {
  [imageHash]: {
    rightsStatus: 'approved',
    ownerAuthorised: true,
    sourceReference: 'synthetic-test-only',
    projectId: 'synthetic',
  },
};
if (process.env.FFMPEG_PATH) {
  const video = path.join(input, 'synthetic.mp4');
  const r = spawnSync(
    process.env.FFMPEG_PATH,
    [
      '-nostdin',
      '-v',
      'error',
      '-f',
      'lavfi',
      '-i',
      'testsrc2=size=640x480:rate=24',
      '-t',
      '2',
      '-c:v',
      'libx264',
      '-pix_fmt',
      'yuv420p',
      video,
    ],
    { encoding: 'utf8' },
  );
  assert.equal(r.status, 0, r.stderr);
  ledger[await hashFile(video)] = {
    ...ledger[imageHash],
    musicStatus: 'remove',
  };
}
const ledgerFile = path.join(base, 'rights.json');
await writeFile(ledgerFile, JSON.stringify(ledger));
const run = spawnSync(
  process.execPath,
  ['scripts/media.mjs', input, output, ledgerFile],
  { encoding: 'utf8' },
);
assert.equal(run.status, 0, run.stderr);
const manifest = JSON.parse(
  await readFile(path.join(output, 'manifest.json'), 'utf8'),
);
assert.equal(manifest.uploadApproved, false);
assert.equal(manifest.media.length, process.env.FFMPEG_PATH ? 2 : 1);
assert.equal(
  manifest.media.find((m) => m.type === 'image').variants.length,
  11,
);
console.log(
  `PASS: synthetic image${process.env.FFMPEG_PATH ? ' and video' : ''} processed; metadata/dimensions/size/decode checks passed; manifest remains unapproved. External fixture directory retained: ${base}`,
);
