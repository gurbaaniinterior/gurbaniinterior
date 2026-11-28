# Media workflow

Originals must be in an owner-chosen directory outside this checkout/workspace and agent context, preferably encrypted/backed up. Do not point Codex at originals, client exports, rights correspondence or production secrets. Git ignore is a secondary defence, not filesystem access control. Public derivatives also stay outside source; publish via reviewed immutable URLs later. Phase 1A acquired one logo-reference image and no project media; nothing uploaded or published. See MEDIA_INVENTORY.md for exact results.

## Phase 1A execution and owner-export fallback

The supplied project source is `gurbani_interior`; the separate logo-only source is `gurbani_3d`. The project attempt stopped on `BadResponseException: Fetching Post metadata failed.` No concrete login/CAPTCHA/HTTP status was reported; do not label it more specifically. Logo profile-picture retrieval succeeded at 150px. No repeated access attempts or platform restrictions bypassed. Acquisition now writes a bounded diagnostic result and preserves hashtags, byte sizes and source references; file handles close after hashing. `--profile-picture-only` never downloads gurbani_3d project posts. No cookies/login/private endpoints or iPhone API support are used.

For a future permitted run, use a new empty external folder per source. `--limit 50` bounds project posts, not every available account asset or total HTTP requests; `max_connection_attempts=1` is per request. Do not rerun the blocked source to chase a different outcome. Account export/originals are now the next content input.

Owner-export preparation: owner downloads their own account information through Instagram Accounts Center, or supplies the original media library (preferable for detail). Place media in an external `incoming/` folder with private caption/date/source sidecars and a `source-ledger.json` mapping relative filenames to source reference, caption, publication date, project grouping evidence, work status and rights status. Keep unknown values null. Preserve export directory order but do not equate it with completed-project order. Do not supply passwords, browser sessions, cookies or unrelated account/private-message exports.

Example source ledger (external file, not an assertion of any real project):

```json
{
  "relative/file.jpg": {
    "sourceUrl": null,
    "sourceReference": "owner-export/reference-to-be-filled",
    "originalCaption": null,
    "publicationDate": null,
    "suggestedCategory": null,
    "suggestedProjectGrouping": null,
    "workStatus": "unknown",
    "rightsStatus": "pending",
    "musicStatus": "pending"
  }
}
```

After receipt: hash all media, retain immutable originals, inspect dimensions/codec through Sharp/FFprobe (not model context), map carousel sets from reliable sidecars, flag likely relations without inventing project identities, and send a small stripped contact sheet for specifically authorised visual categorisation. Rights approval and music review precede publishable derivatives; a private review derivative must remain explicitly unapproved. Existing `scripts/media.mjs` remains the project-processing path after the hash-keyed rights ledger meets its guard. No new user account/API or cloud importer exists.

This phase's helpers use installed Sharp/esbuild and existing media-library hash/path guards:

- `phase1a-logo-preview.mjs`: one stripped native-size logo preview/metadata, no original project media in context.
- `phase1a-prepare.mjs`: offline logo drafts, nullable media manifest, byte report, approximate colour samples and optional gallery archive bundle measurements. Requires ignored `.tmp/phase1a-local.json` from the authorised acquisition; refuses an existing prepared directory. Run once per new evidence session; do not overwrite prior outputs.
- `phase1a-verify.mjs`: hashes, raster dimensions/decode/metadata, ICO structure and a stripped visual comparison sheet; static colour-contrast calculations. Re-running verification is safe; no network/upload.
- `phase1a-icon-audit.py`: only the 12 shortlisted SVGs and licence at one official Lucide commit, no install/execution.

12 faithful logo format/treatment drafts are external; exact hashes/bytes in `phase1a-optimisation-report.json`. No true transparent logo was fabricated, and no SVG redraw made. Padded 180/192/512 canvases are draft-only; full-lockup favicons need an approved simpler master. All media stays unapproved. Original + draft media totals 98,222 bytes; transfer uses selected files, not all alternatives. The source acquisition session is in OS temporary storage; move/back it up to owner-controlled durable storage before cleanup or machine reset.

## Acquisition

Owner supplies profile URL, permission scope and original/export fallback. Isolated `.venv-dev` contains Instaloader 4.16; no gallery-dl/Apify installed. Official [Instaloader usage](https://instaloader.github.io/basic-usage.html) documents public profile acquisition but does not guarantee Instagram will allow unauthenticated access. Check Instagram terms/owner rights first; owner permission is not a right to bypass platform controls.

```powershell
.\.venv-dev\Scripts\python.exe scripts/acquire.py OWNER_USERNAME EXTERNAL_ORIGINALS --owner-authorised --limit 10
```

Run manually outside an agent media-reading workflow. `acquire.py` uses no login/cookies, maximum one connection attempt, no comments/geotags, and caps posts. It preserves caption/date/source sidecars and SHA-256/type records. Reels/carousels available through profile posts are saved by Instaloader; completeness is not guaranteed. Stop on login/private/CAPTCHA/rate-limit/access errors; do not retry through proxies or switch tools to evade restrictions. Partial results remain quarantined. Owner export/originals is the preferred fallback; no need to share Instagram passwords.

Acquisition dimensions start null and project/rights pending: use local processing to obtain dimensions and an owner/editor to map projects. Export may omit source URLs; record an honest export/original reference instead of inventing one. Preserve original captions in private sidecars; public descriptions require owner approval. Do not publish faces, property identifiers, client documents or third-party music without review. An Instagram music licence is not automatically transferable.

## Processing

Install FFmpeg/FFprobe only if absent: inspect `scripts/install-ffmpeg.ps1` and upstream [FFmpeg download links](https://ffmpeg.org/download.html). Script downloads a portable Gyan archive, verifies publisher SHA-256 over HTTPS and extracts under `.tools/ffmpeg` with no global PATH changes. Checksum from the same publisher proves download consistency, not independent supply-chain attestation. Initial PowerShell checksum retrieval failed; fixed with `-UseBasicParsing`, verified retry succeeded.

Sharp processes locally; no Cloudflare transformations. Set session-only `FFMPEG_PATH`/`FFPROBE_PATH` to portable absolute exe paths or use existing PATH tools. Explicit directories and a hash-keyed rights ledger are required:

```json
{
  "<full-source-sha256>": {
    "ownerAuthorised": true,
    "rightsStatus": "approved",
    "projectId": "<owner-approved-project-id>",
    "sourceReference": "<original/export reference>",
    "sourceUrl": null,
    "capturedAt": null,
    "musicStatus": "remove"
  }
}
```

```powershell
node scripts/media.mjs EXTERNAL_ORIGINALS EXTERNAL_EMPTY_OUTPUT EXTERNAL_RIGHTS_JSON
```

Input/output must already exist, be outside the checkout and not overlap. Reject symlinks and >500 MB inputs. Exact duplicate hashes collapse; perceptual duplicates require manual review. Image decode/pixel limits, EXIF rotation, sRGB, metadata stripping, responsive widths 160/480/900/1600/2000, no upscaling; AVIF/WebP quality steps with hard byte ceilings. Social JPEG 1200x630 uses contain (editorial crop remains manual). GIF/SVG/PDF/HEIC and animated/multipage inputs are not supported: explicitly review/convert trusted sources first.

Videos <=180 seconds: local FFprobe metadata, MP4 H.264/yuv420p, optional cleared AAC or removed audio, aspect-preserving 720/1280-width variants, CRF24/rate cap, fast-start, stripped metadata/chapters and decode test. Poster frame near one second becomes WebP. Intermediate PNG is local only and omitted from upload manifest. Portrait reels are preserved without forced landscape crop; responsive art direction remains editorial. Mobile/desktop variants are generated but only the chosen variant should load at runtime.

| Asset           | Target budget |
| --------------- | ------------- |
| Story           | 10–30 KB      |
| Thumbnail       | 40–100 KB     |
| Mobile image    | 100–250 KB    |
| Desktop image   | 200–450 KB    |
| Hero            | 300–600 KB    |
| 30s mobile reel | 3–8 MB        |

Lower bounds are guidance, not minimum padding. Scripts enforce image upper bounds and duration-scaled video maxima, and stop if unmet; do not silently degrade further. Social/poster sizes still require editorial review. Quality checks include actual decoding, dimensions, codec and selected metadata/size validation, plus required human review at intended display size for banding, texture loss, colour, crop, faces and legibility. Synthetic fixtures validate mechanics, not real architectural visual quality or audio rights. GPS/location-sensitive video metadata requires manual FFprobe audit beyond pattern checks before approval. For high-risk originals, inspect stream/side-data too.

Manifest includes source hash/reference/URL, project id, capture date where available, type/dimensions/duration, derivative hashes/bytes/profiles. No media is Base64-embedded. It defaults to `reviewStatus: pending-visual-review` and `uploadApproved: false`; reruns refuse existing per-hash output folders. Failed partial outputs remain private and unapproved; inspect/move them before retrying. No uploader exists, deliberately.

## Upload budget preparation

After rights/visual approvals, explicitly update review flags and uploadApproved. A future uploader must validate files against hashes and sizes and enforce concurrency/reservations. Current preflight checks totals and rejects >8,000,000,000 bytes against a fresh account-wide inventory (including backups/private objects), but performs no upload:

```json
{ "measuredAt": "<current ISO timestamp>", "totalAccountBytes": 0 }
```

```powershell
node scripts/storage-preflight.mjs EXTERNAL_MANIFEST_JSON EXTERNAL_ACCOUNT_INVENTORY_JSON
```

Alerts at 6 GB, freeze 7 GB, hard reject projected >8 GB. Inventory <=1 hour old; include concurrency changes. R2 operation allowances and rounding are independent of bytes; monitor monthly A/B requests and refuse uploads when unknown/near limits. Cache on a custom domain, immutable keys and correct Content-Type/Cache-Control, no public listing and no automatic IA tier. Cloud activation remains approval-gated. See ARCHITECTURE.md.
