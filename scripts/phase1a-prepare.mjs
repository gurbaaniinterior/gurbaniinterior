// Phase 1A offline preparation. No network, uploads, auth or original media in output.
import sharp from 'sharp';
import path from 'node:path';
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { build } from 'esbuild';
import {
  filesIn,
  hashFile,
  outsideCheckout,
  assertBudget,
} from './media-lib.mjs';
const state = JSON.parse(
  (await readFile('.tmp/phase1a-local.json', 'utf8')).replace(/^\uFEFF/, ''),
);
const root = await outsideCheckout(state.originalsRoot);
const output = path.join(root, 'prepared');
await mkdir(output); // Refuse overwrite of an earlier run.
const projectResult = JSON.parse(
  await readFile(path.join(root, 'projects/acquisition-result.json'), 'utf8'),
);
const logoResult = JSON.parse(
  await readFile(path.join(root, 'logo/acquisition-result.json'), 'utf8'),
);
const originals = (await filesIn(path.join(root, 'logo'))).filter((p) =>
  /\.(png|jpe?g|webp)$/i.test(p),
);
const records = [];
const colourBins = new Map();
for (const file of originals) {
  const metadata = await sharp(file).metadata();
  const hash = await hashFile(file);
  const folder = path.join(output, hash.slice(0, 24));
  await mkdir(folder);
  const variants = [];
  const add = async (name, profile, pipeline, detail = {}) => {
    const target = path.join(folder, name);
    await pipeline.toFile(target);
    const meta = await sharp(target).metadata();
    if (meta.exif || meta.xmp) throw new Error('Unexpected output metadata');
    await sharp(target).stats();
    variants.push({
      path: `${hash.slice(0, 24)}/${name}`,
      profile,
      format: meta.format,
      width: meta.width,
      height: meta.height,
      bytes: (await stat(target)).size,
      sha256: await hashFile(target),
      reviewStatus: 'pending-owner-and-visual-approval',
      ...detail,
    });
  };
  await add('logo-original-size.png', 'logo', sharp(file).rotate().png());
  await add(
    'logo-lossless.webp',
    'logo',
    sharp(file).rotate().webp({ lossless: true }),
  );
  await add(
    'logo-web.webp',
    'logo-web',
    sharp(file).rotate().webp({ quality: 85, effort: 6 }),
  );
  for (const size of [16, 32, 48]) {
    await add(
      `favicon-${size}.png`,
      'favicon-draft',
      sharp(file)
        .resize(size, size, { fit: 'contain', withoutEnlargement: true })
        .png(),
      {
        limitation:
          'Full lockup illegible at small sizes; approved simplified master required',
      },
    );
  }
  for (const size of [180, 192, 512]) {
    await add(
      `app-icon-${size}.png`,
      'app-icon-draft',
      sharp(file)
        .resize(size, size, {
          fit: 'contain',
          withoutEnlargement: true,
          background: '#ffffff',
        })
        .png(),
      {
        limitation:
          'Native source centred with padding, no upscaling; not production-approved',
      },
    );
  }
  for (const [name, background] of [
    ['light', '#f6f3ed'],
    ['dark', '#153e3a'],
  ]) {
    await add(
      `logo-${name}-treatment.png`,
      'logo-treatment',
      sharp(file)
        .extend({ top: 24, bottom: 24, left: 24, right: 24, background })
        .png(),
      {
        limitation:
          'Original white tile retained; no inversion or background removal',
      },
    );
  }
  // Multi-size ICO container with PNG payloads: no redrawing of the logo.
  const icons = await Promise.all(
    [16, 32, 48].map((n) => readFile(path.join(folder, `favicon-${n}.png`))),
  );
  const header = Buffer.alloc(6 + 16 * icons.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(icons.length, 4);
  let offset = header.length;
  icons.forEach((bytes, i) => {
    const entry = 6 + 16 * i;
    const size = [16, 32, 48][i];
    header[entry] = size;
    header[entry + 1] = size;
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(bytes.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += bytes.length;
  });
  const ico = path.join(folder, 'favicon-draft.ico');
  await writeFile(ico, Buffer.concat([header, ...icons]));
  variants.push({
    path: `${hash.slice(0, 24)}/favicon-draft.ico`,
    profile: 'favicon-draft',
    format: 'ico',
    sizes: [16, 32, 48],
    bytes: (await stat(ico)).size,
    sha256: await hashFile(ico),
    reviewStatus: 'pending-owner-and-visual-approval',
  });
  const { data, info } = await sharp(file)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += info.channels) {
    const r = data[i],
      g = data[i + 1],
      b = data[i + 2];
    if (Math.max(r, g, b) - Math.min(r, g, b) < 10 || Math.max(r, g, b) > 215)
      continue;
    const key = [r, g, b].map((n) => Math.floor(n / 32)).join(',');
    const bin = colourBins.get(key) ?? { count: 0, r: 0, g: 0, b: 0 };
    bin.count++;
    bin.r += r;
    bin.g += g;
    bin.b += b;
    colourBins.set(key, bin);
  }
  records.push({
    mediaId: `logo-${hash.slice(0, 16)}`,
    sourceUrl: logoResult.sourceUrl,
    originalCaption: null,
    publicationDate: null,
    dateNote:
      'Profile-picture filename timestamp is not treated as a verified publication date',
    mediaType: 'logo-reference',
    width: metadata.width,
    height: metadata.height,
    durationSeconds: null,
    originalFileSize: (await stat(file)).size,
    optimisedFileSize: variants.find((v) => v.profile === 'logo-web').bytes,
    sha256: hash,
    suggestedCategory: 'brand-reference',
    suggestedProjectGrouping: null,
    altTextDraft: 'Gurbani logo with a stylised G and architectural linework',
    rightsApprovalStatus: 'acquisition-authorised-publication-pending',
    brandApprovalStatus: 'pending-confirmation-for-Gurbani-Interiors',
    variants,
  });
}
const palette = [...colourBins.values()]
  .sort((a, b) => b.count - a.count)
  .slice(0, 8)
  .map((b) => ({
    sample:
      '#' +
      ['r', 'g', 'b']
        .map((key) =>
          Math.round(b[key] / b.count)
            .toString(16)
            .padStart(2, '0'),
        )
        .join(''),
    pixels: b.count,
  }));
const inventory = {
  schemaVersion: 1,
  preparedAt: new Date().toISOString(),
  uploadApproved: false,
  acquisition: { projects: projectResult, logo: logoResult },
  projectMediaStatus: 'blocked-no-assets-downloaded',
  media: records,
  paletteSamples: palette,
};
const derivativeBytes = records
  .flatMap((r) => r.variants)
  .reduce((n, v) => n + v.bytes, 0);
assertBudget(0, derivativeBytes);
const originalBytes = records.reduce((n, r) => n + r.originalFileSize, 0);
const selectedBytes = records.reduce((n, r) => n + r.optimisedFileSize, 0);
const optimisation = {
  schemaVersion: 1,
  projectPhotographs: 0,
  projectVideos: 0,
  logoSources: records.length,
  originalMediaBytes: originalBytes,
  selectedLogoWebBytes: selectedBytes,
  allDerivativeBytes: derivativeBytes,
  projectResponsiveVariantBytes: 0,
  projectThumbnailBytes: 0,
  projectVideoBytes: 0,
  logoAndIconBytes: derivativeBytes,
  duplicateFiles: 0,
  compressionPercentSelectedWebVariant: originalBytes
    ? (1 - selectedBytes / originalBytes) * 100
    : null,
  compressionPercentWholeLibrary: null,
  note: 'No project library acquired. Derivatives include alternative/draft logo assets and are not all loaded together.',
  variants: records.flatMap((r) => r.variants),
};
await writeFile(
  path.join(output, 'media-manifest.json'),
  JSON.stringify(inventory, null, 2),
);
await writeFile(
  'docs/phase1a-media-manifest.json',
  JSON.stringify(inventory, null, 2),
);
await writeFile(
  'docs/phase1a-optimisation-report.json',
  JSON.stringify(optimisation, null, 2),
);
// Package archive audit only; no package entrypoint execution or installation.
const measurements = [];
for (const [name, entry] of [
  [
    'embla-carousel@8.6.0',
    '.tmp/library-audit/embla-carousel-8.6.0/package/esm/embla-carousel.esm.js',
  ],
  [
    'photoswipe-core@5.4.4',
    '.tmp/library-audit/photoswipe-5.4.4/package/dist/photoswipe.esm.js',
  ],
  [
    'photoswipe-lightbox@5.4.4',
    '.tmp/library-audit/photoswipe-5.4.4/package/dist/photoswipe-lightbox.esm.js',
  ],
]) {
  const result = await build({
    entryPoints: [entry],
    bundle: true,
    minify: true,
    write: false,
    format: 'esm',
    target: 'es2022',
    platform: 'browser',
    legalComments: 'none',
  });
  const bytes = result.outputFiles[0].contents;
  measurements.push({
    name,
    minifiedBytes: bytes.length,
    gzipBytes: gzipSync(bytes).length,
  });
}
const css = await readFile(
  '.tmp/library-audit/photoswipe-5.4.4/package/dist/photoswipe.css',
);
measurements.push({
  name: 'photoswipe-css@5.4.4',
  sourceBytes: css.length,
  gzipBytes: gzipSync(css).length,
});
await writeFile(
  'docs/phase1a-library-measurements.json',
  JSON.stringify(
    {
      method:
        'Existing esbuild, bundle/minify browser ESM ES2022, gzip default; library-only with exports retained, no React/wrapper/app code. CSS is distributed source, gzip only. Archives in ignored .tmp; no package installed.',
      measurements,
    },
    null,
    2,
  ),
);
console.log(
  JSON.stringify({
    originalBytes,
    selectedBytes,
    derivativeBytes,
    palette,
    measurements,
  }),
);
