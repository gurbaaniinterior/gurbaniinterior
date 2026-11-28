import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { readdir, lstat, realpath } from 'node:fs/promises';
import path from 'node:path';
export const CEILING = 8_000_000_000;
export const profiles = [
  { name: 'story', width: 160, max: 30_000 },
  { name: 'thumbnail', width: 480, max: 100_000 },
  { name: 'mobile', width: 900, max: 250_000 },
  { name: 'desktop', width: 1600, max: 450_000 },
  { name: 'hero', width: 2000, max: 600_000 },
];
export async function hashFile(file) {
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(file)) hash.update(chunk);
  return hash.digest('hex');
}
export async function filesIn(dir) {
  const found = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, e.name);
    if (e.isSymbolicLink())
      throw new Error('Symlinks are not permitted in media inputs');
    if (e.isDirectory()) found.push(...(await filesIn(file)));
    else if (e.isFile()) found.push(file);
  }
  return found.sort();
}
export function assertBudget(existing, incoming, ceiling = CEILING) {
  if (
    ![existing, incoming, ceiling].every(Number.isSafeInteger) ||
    existing < 0 ||
    incoming < 0 ||
    ceiling < 0
  )
    throw new Error('Invalid storage measurement');
  if (existing + incoming > ceiling)
    throw new Error('Storage ceiling exceeded');
  return existing + incoming;
}
export async function outsideCheckout(dir) {
  const resolved = await realpath(dir);
  const root = await realpath(process.cwd());
  const rel = path.relative(root, resolved);
  if (
    !rel ||
    (!rel.startsWith('..' + path.sep) && rel !== '..' && !path.isAbsolute(rel))
  )
    throw new Error('Originals/output must be outside the checkout');
  if (!(await lstat(resolved)).isDirectory())
    throw new Error('Expected directory');
  return resolved;
}
