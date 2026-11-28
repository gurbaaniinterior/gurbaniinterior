"""Read a small explicit Lucide SVG shortlist, not the complete icon package."""
import gzip, hashlib, json, pathlib, urllib.request
names = ['house', 'briefcase-business', 'layers', 'star', 'user-round', 'heart', 'message-circle', 'bookmark', 'share-2', 'x', 'play', 'volume-x']
root = pathlib.Path('.tmp/library-audit/lucide')
root.mkdir(exist_ok=True)
def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'gurbani-phase1a-audit'}), timeout=20) as response:
        return response.read()
commit = json.loads(get('https://api.github.com/repos/lucide-icons/lucide/commits/main'))['sha']
rows = []
combined = b''
for name in names:
    data = get(f'https://raw.githubusercontent.com/lucide-icons/lucide/{commit}/icons/{name}.svg')
    (root / (name + '.svg')).write_bytes(data)
    rows.append(dict(icon=name, bytes=len(data), gzipBytes=len(gzip.compress(data, mtime=0)), sha256=hashlib.sha256(data).hexdigest()))
    combined += data
licence = get(f'https://raw.githubusercontent.com/lucide-icons/lucide/{commit}/LICENSE')
(root / 'LICENSE').write_bytes(licence)
result = dict(commit=commit, source='https://github.com/lucide-icons/lucide', method='12 raw individual upstream SVGs; combined gzip is a lower-bound transport scenario, not a rendered sprite/component bundle', sourceBytes=len(combined), combinedGzipBytes=len(gzip.compress(combined, mtime=0)), icons=rows)
pathlib.Path('docs/phase1a-icon-measurements.json').write_text(json.dumps(result, indent=2) + '\n', encoding='utf-8')
print(json.dumps({k:v for k,v in result.items() if k != 'icons'}))
