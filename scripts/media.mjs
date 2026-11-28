import sharp from 'sharp';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { readFile, writeFile, mkdir, stat, readdir } from 'node:fs/promises';
import {
  profiles,
  hashFile,
  filesIn,
  outsideCheckout,
  assertBudget,
} from './media-lib.mjs';

// Explicit CLI arguments; no implicit scans of the owner's filesystem.
// node scripts/media.mjs <external-input> <external-output> <rights-ledger.json>
const [inputArg, outputArg, ledgerArg] = process.argv.slice(2);
if (!inputArg || !outputArg || !ledgerArg)
  throw new Error(
    'Provide external input, external output and rights ledger paths. See docs/MEDIA_PIPELINE.md',
  );
const input = await outsideCheckout(inputArg);
const output = await outsideCheckout(outputArg);
if ((await readdir(output)).length > 0)
  throw new Error(
    'Output must be empty; preserve and review previous processing runs',
  );
const overlaps = (a, b) => {
  const rel = path.relative(a, b);
  return !rel || (!rel.startsWith('..' + path.sep) && !path.isAbsolute(rel));
};
if (overlaps(input, output) || overlaps(output, input))
  throw new Error('Input and output must be separate, non-nested directories');
const ledger = JSON.parse(await readFile(ledgerArg, 'utf8'));
const seen = new Map();
const manifest = [];
const run = (cmd, args) => {
  const r = spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 2_000_000 });
  if (r.error || r.status !== 0)
    throw new Error(
      `Media command failed: ${path.basename(cmd)} (inspect local stderr privately)`,
    );
  return r.stdout;
};
for (const file of await filesIn(input)) {
  const ext = path.extname(file).toLowerCase();
  if (
    ![
      '.jpg',
      '.jpeg',
      '.png',
      '.webp',
      '.avif',
      '.mp4',
      '.mov',
      '.m4v',
    ].includes(ext)
  )
    continue;
  if ((await stat(file)).size > 500_000_000)
    throw new Error('Input exceeds 500 MB processing limit');
  const hash = await hashFile(file);
  const rights = ledger[hash];
  if (
    !rights ||
    rights.rightsStatus !== 'approved' ||
    !rights.ownerAuthorised ||
    !rights.projectId ||
    !rights.sourceReference
  )
    throw new Error(`Rights review missing for hash ${hash}`);
  if (seen.has(hash)) {
    manifest.push({ sha256: hash, duplicateOf: seen.get(hash) });
    continue;
  }
  const id = hash.slice(0, 24);
  seen.set(hash, id);
  const record = {
    id,
    sha256: hash,
    sourceReference: rights.sourceReference,
    sourceUrl: rights.sourceUrl ?? null,
    capturedAt: rights.capturedAt ?? null,
    projectId: rights.projectId,
    rightsStatus: rights.rightsStatus,
    captionReference: rights.captionReference ?? null,
    variants: [],
    reviewStatus: 'pending-visual-review',
  };
  const folder = path.join(output, id);
  // Never overwrite an earlier run: review or move it first.
  await mkdir(folder);
  const addVariant = async (target, detail) => {
    const info = await stat(target);
    record.variants.push({
      path: path.relative(output, target).split(path.sep).join('/'),
      bytes: info.size,
      sha256: await hashFile(target),
      ...detail,
    });
  };
  if (ext !== '.mp4' && ext !== '.mov' && ext !== '.m4v') {
    const meta = await sharp(file, {
      limitInputPixels: 80_000_000,
      animated: false,
    }).metadata();
    if (!meta.width || !meta.height || (meta.pages ?? 1) > 1)
      throw new Error('Unsupported dimensions or animated image');
    record.type = 'image';
    record.width = meta.width;
    record.height = meta.height;
    for (const profile of profiles) {
      for (const format of ['webp', 'avif']) {
        const target = path.join(folder, `${profile.name}.${format}`);
        let size = 0;
        for (const quality of [78, 68, 58, 48]) {
          const pipeline = sharp(file, { limitInputPixels: 80_000_000 })
            .rotate()
            .resize({ width: profile.width, withoutEnlargement: true })
            .toColourspace('srgb');
          await pipeline
            .toFormat(format, { quality, effort: 4 })
            .toFile(target);
          size = (await stat(target)).size;
          if (size <= profile.max) break;
        }
        const check = await sharp(target).metadata();
        if (
          check.exif ||
          check.xmp ||
          !check.width ||
          !check.height ||
          size > profile.max
        )
          throw new Error('Image metadata/dimension/size validation failed');
        await sharp(target).stats(); // Decode validation, not a perceptual-quality guarantee.
        await addVariant(target, {
          format,
          profile: profile.name,
          width: check.width,
          height: check.height,
          budget: profile.max,
        });
      }
    }
    const social = path.join(folder, 'social.jpg');
    await sharp(file)
      .rotate()
      .resize(1200, 630, { fit: 'contain', background: '#f4f1ed' })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(social);
    await addVariant(social, {
      format: 'jpeg',
      profile: 'social',
      width: 1200,
      height: 630,
    });
  } else {
    if (rights.musicStatus !== 'cleared' && rights.musicStatus !== 'remove')
      throw new Error('Music licensing review required');
    const ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg';
    const ffprobe = process.env.FFPROBE_PATH || 'ffprobe';
    const probe = JSON.parse(
      run(ffprobe, [
        '-v',
        'error',
        '-show_format',
        '-show_streams',
        '-of',
        'json',
        file,
      ]),
    );
    const stream = probe.streams.find((s) => s.codec_type === 'video');
    const duration = Number(probe.format.duration);
    if (
      !stream ||
      !Number.isFinite(duration) ||
      duration <= 0 ||
      duration > 180
    )
      throw new Error(
        'Video missing or longer than 180 seconds; editorial review required',
      );
    record.type = 'video';
    record.width = stream.width;
    record.height = stream.height;
    record.duration = duration;
    for (const [name, width, bitrate] of [
      ['mobile', 720, '1400k'],
      ['desktop', 1280, '2400k'],
    ]) {
      const target = path.join(folder, `${name}.mp4`);
      run(ffmpeg, [
        '-nostdin',
        '-v',
        'error',
        '-n',
        '-i',
        file,
        '-map',
        '0:v:0',
        ...(rights.musicStatus === 'remove'
          ? ['-an']
          : ['-map', '0:a:0?', '-c:a', 'aac', '-b:a', '96k']),
        '-vf',
        `scale=w='min(${width},iw)':h=-2,setsar=1`,
        '-c:v',
        'libx264',
        '-pix_fmt',
        'yuv420p',
        '-crf',
        '24',
        '-maxrate',
        bitrate,
        '-bufsize',
        '2800k',
        '-movflags',
        '+faststart',
        '-map_metadata',
        '-1',
        '-map_chapters',
        '-1',
        target,
      ]);
      run(ffmpeg, ['-nostdin', '-v', 'error', '-i', target, '-f', 'null', '-']);
      const checked = JSON.parse(
        run(ffprobe, [
          '-v',
          'error',
          '-show_streams',
          '-show_format',
          '-of',
          'json',
          target,
        ]),
      );
      const video = checked.streams.find((s) => s.codec_type === 'video');
      if (
        video?.codec_name !== 'h264' ||
        (checked.format.tags &&
          Object.keys(checked.format.tags).some((key) =>
            /location|gps/i.test(key),
          ))
      )
        throw new Error('Video codec or metadata validation failed');
      const max = Math.ceil(
        (duration / 30) * (name === 'mobile' ? 8_000_000 : 12_000_000),
      );
      if ((await stat(target)).size > max)
        throw new Error('Video exceeds budget');
      await addVariant(target, {
        format: 'mp4',
        profile: name,
        width: video.width,
        height: video.height,
        budget: max,
      });
    }
    const posterRaw = path.join(folder, 'poster.png');
    run(ffmpeg, [
      '-nostdin',
      '-v',
      'error',
      '-n',
      '-ss',
      String(Math.min(1, duration / 2)),
      '-i',
      file,
      '-frames:v',
      '1',
      '-map_metadata',
      '-1',
      posterRaw,
    ]);
    const poster = path.join(folder, 'poster.webp');
    await sharp(posterRaw)
      .resize({ width: 900, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(poster);
    // Intermediate poster stays local; manifest includes only the compressed public derivative.
    await addVariant(poster, { format: 'webp', profile: 'poster' });
  }
  manifest.push(record);
}
const totalBytes = manifest
  .flatMap((m) => m.variants ?? [])
  .reduce((n, v) => n + v.bytes, 0);
assertBudget(0, totalBytes);
await writeFile(
  path.join(output, 'manifest.json'),
  JSON.stringify(
    { schemaVersion: 1, totalBytes, uploadApproved: false, media: manifest },
    null,
    2,
  ),
);
console.log(
  `Processed ${manifest.length} records; ${totalBytes} derivative bytes. Visual review and upload approval still required.`,
);
