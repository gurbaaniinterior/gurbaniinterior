import sharp from 'sharp';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { filesIn, hashFile, outsideCheckout } from './media-lib.mjs';
const state = JSON.parse(
  (await readFile('.tmp/phase1a-local.json', 'utf8')).replace(/^\uFEFF/, ''),
);
const dir = await outsideCheckout(path.join(state.originalsRoot, 'logo'));
const files = (await filesIn(dir)).filter((file) =>
  /\.(jpe?g|png|webp)$/i.test(file),
);
if (files.length !== 1)
  throw new Error('Expected exactly one acquired logo reference');
const file = files[0];
const meta = await sharp(file, { limitInputPixels: 20_000_000 }).metadata();
await mkdir('.tmp/phase1a', { recursive: true });
await sharp(file)
  .rotate()
  .resize({ width: 640, withoutEnlargement: true })
  .png()
  .toFile('.tmp/phase1a/logo-preview.png');
const result = {
  filename: path.basename(file),
  width: meta.width,
  height: meta.height,
  format: meta.format,
  hasAlpha: meta.hasAlpha,
  sha256: await hashFile(file),
  source: 'https://www.instagram.com/gurbani_3d/',
};
await writeFile(
  '.tmp/phase1a/logo-metadata.json',
  JSON.stringify(result, null, 2),
);
console.log(JSON.stringify(result));
