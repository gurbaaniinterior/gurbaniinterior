"""Download official portable Gitleaks release and verify publisher checksum."""
import hashlib, io, json, pathlib, urllib.request, zipfile, tarfile, sys
base = pathlib.Path('.tools/gitleaks')
if base.exists():
    raise SystemExit('Destination exists; inspect instead of overwriting')
def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'gurbani-phase0-audit'})
    with urllib.request.urlopen(req, timeout=60) as response:
        return response.read()
release = json.loads(get('https://api.github.com/repos/gitleaks/gitleaks/releases/tags/v8.30.1'))
assets = {a['name']: a['browser_download_url'] for a in release['assets']}
suffix = 'windows_x64.zip' if sys.platform == 'win32' else 'linux_x64.tar.gz'
name = next(n for n in assets if n.endswith(suffix))
checksums = get(next(url for n, url in assets.items() if 'checksums' in n and n.endswith('.txt'))).decode()
expected = next(line.split()[0] for line in checksums.splitlines() if line.split()[-1].lstrip('*') == name)
archive = get(assets[name])
if hashlib.sha256(archive).hexdigest() != expected:
    raise SystemExit('Checksum mismatch')
base.mkdir(parents=True)
if sys.platform == 'win32':
    with zipfile.ZipFile(io.BytesIO(archive)) as z:
        exe = next(n for n in z.namelist() if pathlib.PurePosixPath(n).name == 'gitleaks.exe')
        (base / 'gitleaks.exe').write_bytes(z.read(exe))
else:
    with tarfile.open(fileobj=io.BytesIO(archive), mode='r:gz') as t:
        entry = next(m for m in t.getmembers() if m.name == 'gitleaks' and m.isfile())
        with t.extractfile(entry) as binary:
            (base / 'gitleaks').write_bytes(binary.read())
        (base / 'gitleaks').chmod(0o755)
(base / 'provenance.json').write_text(json.dumps(dict(tag=release['tag_name'], source=assets[name], sha256=expected), indent=2))
print('Verified and installed', release['tag_name'], 'to', base)
