import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
const root = await mkdir(
  path.join(os.tmpdir(), 'gurbani-phase1b-' + Date.now()),
  { recursive: true },
);
const input = path.join(root, 'input'),
  output = path.join(root, 'output');
await mkdir(input);
await mkdir(output);
const ids = [
  'photo-1600210492486-724fe5c67fb0',
  'photo-1600607687920-4e2a09cf159d',
  'photo-1600566753086-00f18fb6b3ea',
  'photo-1600210491892-03d54c0aaf87',
];
const ledger = {};
for (let i = 0; i < ids.length; i++) {
  const url = `https://images.unsplash.com/${ids[i]}?auto=format&fit=max&w=1800&q=85`;
  const response = await fetch(url);
  if (!response.ok) throw Error('Image fetch ' + response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  await writeFile(path.join(input, `${i}.jpg`), bytes);
  ledger[createHash('sha256').update(bytes).digest('hex')] = {
    rightsStatus: 'approved',
    ownerAuthorised: true,
    projectId: `sample-${i}`,
    sourceReference:
      'Temporary sample under https://unsplash.com/license; not studio work',
    sourceUrl: url,
  };
}
const ledgerPath = path.join(root, 'rights.json');
await writeFile(ledgerPath, JSON.stringify(ledger));
const result = spawnSync(
  process.execPath,
  ['scripts/media.mjs', input, output, ledgerPath],
  { stdio: 'inherit' },
);
if (result.status) throw Error('Pipeline failed');
const manifest = JSON.parse(
  await readFile(path.join(output, 'manifest.json'), 'utf8'),
);
const media = [];
for (const m of manifest.media) {
  const n = Number(m.projectId.split('-')[1]);
  for (const v of m.variants)
    await copyFile(
      path.join(output, v.path),
      `public/media/sample-${n}-${path.basename(v.path)}`,
    );
  media[n] = {
    ...m,
    variants: m.variants.map((v) => ({
      ...v,
      path: `/media/sample-${n}-${path.basename(v.path)}`,
    })),
  };
}
await writeFile(
  'docs/phase1b-media.json',
  JSON.stringify({ totalBytes: manifest.totalBytes, media }, null, 2),
);
const state = JSON.parse(
  (await readFile('.tmp/phase1a-local.json', 'utf8')).replace(/^\uFEFF/, ''),
);
await copyFile(
  path.join(
    state.originalsRoot,
    'prepared/79cdea874cbefc5c856713ad/logo-web.webp',
  ),
  'public/media/logo.webp',
);
for (const family of ['Manrope', 'Newsreader']) {
  const fontResponse = await fetch(
    `https://cdn.jsdelivr.net/npm/@fontsource/${family.toLowerCase()}@5.2.8/files/${family.toLowerCase()}-latin-400-normal.woff2`,
  );
  if (!fontResponse.ok) throw Error('Font fetch');
  await writeFile(
    `public/fonts/${family.toLowerCase()}.woff2`,
    Buffer.from(await fontResponse.arrayBuffer()),
  );
  const license = await (
    await fetch(
      `https://raw.githubusercontent.com/google/fonts/main/ofl/${family.toLowerCase()}/OFL.txt`,
    )
  ).text();
  await writeFile(`public/fonts/${family}-OFL.txt`, license);
}
console.log(
  'Prepared four sample sets, original-identity logo derivative and two fonts.',
);
