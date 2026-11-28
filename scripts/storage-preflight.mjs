import { readFile } from 'node:fs/promises';
import { assertBudget } from './media-lib.mjs';
const [manifestPath, inventoryPath] = process.argv.slice(2);
if (!manifestPath || !inventoryPath)
  throw new Error(
    'Supply derivative manifest and fresh account-wide inventory JSON',
  );
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
const inventory = JSON.parse(await readFile(inventoryPath, 'utf8'));
if (
  !Number.isFinite(Date.parse(inventory.measuredAt)) ||
  Date.now() - Date.parse(inventory.measuredAt) > 3_600_000 ||
  Date.parse(inventory.measuredAt) > Date.now()
)
  throw new Error('Inventory must be measured within the last hour');
if (
  !Array.isArray(manifest.media) ||
  manifest.uploadApproved !== true ||
  manifest.media.some(
    (m) =>
      m.variants &&
      (m.rightsStatus !== 'approved' || m.reviewStatus !== 'approved'),
  )
)
  throw new Error(
    'Rights, visual review and explicit upload approval required',
  );
const incoming = manifest.media
  .flatMap((m) => m.variants ?? [])
  .reduce((n, v) => {
    if (!Number.isSafeInteger(v.bytes) || v.bytes < 0)
      throw new Error('Invalid variant byte count');
    return n + v.bytes;
  }, 0);
if (incoming !== manifest.totalBytes)
  throw new Error('Manifest total mismatch');
const projected = assertBudget(inventory.totalAccountBytes, incoming);
console.log(
  `Preflight only: projected ${projected} bytes <= 8,000,000,000. No uploads performed. Reconcile object hashes before any future uploader.`,
);
