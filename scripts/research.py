"""Read only official GitHub metadata; no repository cloning or credentials."""
import concurrent.futures, json, pathlib, urllib.request
REPOS = 'withastro/astro facebook/react tailwindlabs/tailwindcss honojs/hono cloudflare/workers-sdk cloudflare/skills drizzle-team/drizzle-orm shadcn-ui/ui motiondivision/motion greensock/GSAP davidjerleke/embla-carousel lucide-icons/lucide darkroomengineering/lenis dimsemenov/PhotoSwipe instaloader/instaloader mikf/gallery-dl lovell/sharp FFmpeg/FFmpeg microsoft/playwright vitest-dev/vitest colinhacks/zod dequelabs/axe-core GoogleChrome/lighthouse-ci gitleaks/gitleaks'.split()
def read(repo):
    try:
        req = urllib.request.Request('https://api.github.com/repos/' + repo, headers={'User-Agent': 'gurbani-phase0-audit'})
        with urllib.request.urlopen(req, timeout=30) as response: data = json.load(response)
        return dict(repo=repo, url=data['html_url'], archived=data['archived'], pushed_at=data['pushed_at'], default_branch=data['default_branch'], license=data.get('license'), commit_url=data['html_url'] + '/commits/' + data['default_branch'])
    except Exception as exc:
        return dict(repo=repo, error=str(exc))
if __name__ == '__main__':
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool: results = list(pool.map(read, REPOS))
    pathlib.Path('docs').mkdir(exist_ok=True)
    pathlib.Path('docs/research.json').write_text(json.dumps(results, indent=2) + '\n', encoding='utf-8')
    for result in results: print(result['repo'], result.get('license', {}).get('spdx_id') if result.get('license') else 'unknown', result.get('pushed_at', result.get('error')))
