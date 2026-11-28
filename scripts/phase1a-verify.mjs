import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { hashFile } from './media-lib.mjs';
const state = JSON.parse(
  (await readFile('.tmp/phase1a-local.json', 'utf8')).replace(/^\uFEFF/, ''),
);
const manifest = JSON.parse(
  await readFile('docs/phase1a-media-manifest.json', 'utf8'),
);
assert.equal(manifest.uploadApproved, false);
assert.equal(manifest.media.length, 1);
assert.equal(manifest.acquisition.projects.status, 'blocked');
for (const media of manifest.media) {
  for (const v of media.variants) {
    const file = path.join(state.originalsRoot, 'prepared', v.path);
    assert.equal(await hashFile(file), v.sha256);
    if (v.format === 'ico') {
      const ico = await readFile(file);
      assert.equal(ico.readUInt16LE(2), 1);
      assert.equal(ico.readUInt16LE(4), 3);
    } else {
      const metadata = await sharp(file).metadata();
      assert.equal(metadata.width, v.width);
      assert.equal(metadata.height, v.height);
      assert.ok(!metadata.exif && !metadata.xmp);
      await sharp(file).stats();
    }
  }
}
const variants = manifest.media[0].variants;
const chosen = [
  'logo-original-size.png',
  'logo-web.webp',
  'logo-dark-treatment.png',
  'favicon-32.png',
  'app-icon-192.png',
];
const layers = await Promise.all(
  chosen.map(async (name, i) => ({
    input: await sharp(
      path.join(
        state.originalsRoot,
        'prepared',
        variants.find((v) => v.path.endsWith('/' + name)).path,
      ),
    )
      .resize({
        width: 198,
        height: 198,
        fit: 'contain',
        withoutEnlargement: true,
        background: '#ecece8',
      })
      .png()
      .toBuffer(),
    left: i * 210 + 6,
    top: 6,
  })),
);
await sharp({
  create: { width: 1050, height: 210, channels: 3, background: '#ecece8' },
})
  .composite(layers)
  .png()
  .toFile('.tmp/phase1a/logo-review.png');
const luminance = (hex) => {
  const values = hex
    .match(/[a-f0-9]{2}/gi)
    .map((v) => parseInt(v, 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return values[0] * 0.2126 + values[1] * 0.7152 + values[2] * 0.0722;
};
const pairs = [
  ['primary on white', '#0e3430', '#ffffff'],
  ['ink on canvas', '#172b28', '#f6f3ed'],
  ['muted on canvas', '#58645f', '#f6f3ed'],
  ['sand on white (decoration only)', '#cfc8b8', '#ffffff'],
  ['error on white', '#a33132', '#ffffff'],
];
const contrasts = pairs.map(([usage, foreground, background]) => {
  const a = luminance(foreground),
    b = luminance(background);
  return {
    usage,
    foreground,
    background,
    ratio: Number(
      ((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(2),
    ),
  };
});
for (const pair of contrasts.filter((p) => !p.usage.includes('decoration')))
  assert.ok(pair.ratio >= 4.5);
await writeFile(
  'docs/phase1a-colour-checks.json',
  JSON.stringify(
    {
      method:
        'WCAG sRGB relative luminance formula; static proposed colours only, not a rendered accessibility audit',
      contrasts,
    },
    null,
    2,
  ),
);
console.log(JSON.stringify({ variantsVerified: variants.length, contrasts }));
