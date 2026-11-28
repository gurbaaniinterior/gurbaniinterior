"""Offline synthetic compression only; no provider, auth or project context."""
import json, os, pathlib, time
os.environ['HEADROOM_OFFLINE'] = '1'
os.environ['HEADROOM_BEACON'] = 'off'
os.environ['HEADROOM_CCR_BACKEND'] = 'memory'
os.environ['HEADROOM_WORKSPACE_DIR'] = str(pathlib.Path('.tmp/headroom').resolve())
os.environ['HEADROOM_LOG_MESSAGES'] = 'false'
os.environ['HF_HUB_OFFLINE'] = '1'
os.environ['LITELLM_LOCAL_MODEL_COST_MAP'] = 'True'
os.environ['TIKTOKEN_CACHE_DIR'] = str(pathlib.Path('.tmp/tiktoken-cache').resolve())
from headroom import compress
rows = [dict(id=i, status='ok', message='Synthetic fixture successfully validated', duration_ms=10) for i in range(200)]
rows[137]['status'] = 'error'
rows[137]['message'] = 'SYNTHETIC_FAILURE_137'
messages = [dict(role='user', content='Identify the failed fixture.'), dict(role='tool', tool_call_id='synthetic', content=json.dumps(rows))]
started = time.perf_counter()
result = compress(messages, model='gpt-4o')
elapsed = (time.perf_counter() - started) * 1000
out = dict(kind='offline-synthetic-not-codex', tokenizer='gpt-4o o200k_base; verify no estimation warning in run output', tokens_before=result.tokens_before, tokens_after=result.tokens_after, tokens_saved=result.tokens_saved, fraction_removed=result.compression_ratio, elapsed_ms=round(elapsed, 2), error_marker_retained='SYNTHETIC_FAILURE_137' in json.dumps(result.messages), retrieval_overhead='not measured; no retrieval performed', excludes='provider usage, retrieval tokens, cache effects and answer accuracy')
pathlib.Path('docs/headroom-benchmark.json').write_text(json.dumps(out, indent=2) + '\n', encoding='utf-8')
print(json.dumps(out))
