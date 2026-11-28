"""Owner-authorised public Instagram acquisition. No login, cookies or retries."""
import argparse, hashlib, itertools, json, pathlib, re, sys
from datetime import datetime, timezone
import instaloader

parser = argparse.ArgumentParser()
parser.add_argument('profile', help='Owner-provided public username, not a URL')
parser.add_argument('output', type=pathlib.Path, help='Existing external originals directory')
parser.add_argument('--owner-authorised', action='store_true')
parser.add_argument('--limit', type=int, default=10)
parser.add_argument('--profile-picture-only', action='store_true')
args = parser.parse_args()
if not args.owner_authorised or not 1 <= args.limit <= 50:
    parser.error('Explicit owner authorisation and a limit of 1–50 posts required')
root = pathlib.Path.cwd().resolve()
output = args.output.resolve(strict=True)
if output == root or root in output.parents:
    parser.error('Originals must be outside the checkout and Codex workspace')
if any(output.iterdir()):
    parser.error('Output must be empty; preserve previous acquisition evidence')
if not args.profile.replace('_', '').replace('.', '').isalnum() or '/' in args.profile:
    parser.error('Invalid profile username')
loader = instaloader.Instaloader(
    dirname_pattern=str(output / '{profile}' / ('profile' if args.profile_picture_only else '{shortcode}')),
    download_comments=False, download_geotags=False, download_video_thumbnails=True,
    save_metadata=True, compress_json=False, max_connection_attempts=1,
    request_timeout=30, quiet=True, iphone_support=False,
)
records = []
result = dict(profile=args.profile, sourceUrl=f'https://www.instagram.com/{args.profile}/',
              role='logo-reference' if args.profile_picture_only else 'project-content',
              attemptedAt=datetime.now(timezone.utc).isoformat(), authentication='none',
              connectionAttempts=1, status='started', failure=None)
try:
    profile = instaloader.Profile.from_username(loader.context, args.profile)
    if profile.is_private:
        raise RuntimeError('Private account: stop and request owner export')
    if args.profile_picture_only:
        loader.download_profilepic(profile)
        logo_assets = []
        for file in sorted((output / profile.username).rglob('*')):
            if file.is_file() and file.suffix.lower() in {'.jpg', '.jpeg', '.png', '.webp'}:
                with file.open('rb') as stream:
                    digest = hashlib.file_digest(stream, 'sha256').hexdigest()
                logo_assets.append(dict(file=str(file.relative_to(output)), sha256=digest, originalBytes=file.stat().st_size, mediaType='logo-reference', dimensions=None))
        records.append(dict(sourceUrl=result['sourceUrl'], capturedAt=None, caption=None, projectId=None, rightsStatus='pending-brand-approval', assets=logo_assets))
    for post in ([] if args.profile_picture_only else itertools.islice(profile.get_posts(), args.limit)):
        loader.download_post(post, target=profile.username)
        folder = output / profile.username / post.shortcode
        assets = []
        for file in sorted(folder.iterdir()):
            if file.suffix.lower() in {'.jpg', '.jpeg', '.png', '.mp4'}:
                with file.open('rb') as stream:
                    digest = hashlib.file_digest(stream, 'sha256').hexdigest()
                assets.append(dict(file=str(file.relative_to(output)), sha256=digest, originalBytes=file.stat().st_size, mediaType='video' if file.suffix == '.mp4' else 'image', dimensions=None))
        records.append(dict(sourceUrl=f'https://www.instagram.com/p/{post.shortcode}/', capturedAt=post.date_utc.replace(tzinfo=timezone.utc).isoformat(), caption=post.caption, hashtags=post.caption_hashtags, projectId=None, rightsStatus='pending', musicStatus='pending', assets=assets))
    result['status'] = 'completed'
except Exception as exc:
    # Never print HTTP response bodies, cookies, tokens or client data.
    diagnostic = re.sub(r'(?i)(token|password|cookie|authorization)([=: ]+)[^\s,;]+', r'\1\2[REDACTED]', str(exc))
    result['status'] = 'blocked'
    result['failure'] = dict(type=type(exc).__name__, reason=diagnostic[:600])
    sys.exitcode = 1
finally:
    (output / 'acquisition-manifest.json').write_text(json.dumps(records, indent=2), encoding='utf-8')
    result['records'] = len(records)
    result['assets'] = sum(1 for p in output.rglob('*') if p.is_file() and p.suffix.lower() in {'.jpg', '.jpeg', '.png', '.webp', '.mp4'})
    (output / 'acquisition-result.json').write_text(json.dumps(result, indent=2), encoding='utf-8')
    print(json.dumps(result))
if getattr(sys, 'exitcode', 0):
    sys.exit(1)
