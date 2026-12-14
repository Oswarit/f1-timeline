"""Refresh changed static asset names and the F1 Timeline service-worker generation.
Run once in the release checkout after merging feature changes, before committing site/.
"""
from hashlib import sha256
from pathlib import Path
import re
import json

root = Path(__file__).resolve().parents[1] / 'site'
assets = root / 'assets'
sw = root / 'sw.js'
text = sw.read_text()
pages = list(root.rglob('index.html'))
assert len(pages) >= 1
changed = {}
for prefix,ext in [('app','js'),('app','css'),('product','js'),('product','css'),('on-this-day','js'),('more','js')]:
    source, = assets.glob(prefix + '.*.' + ext)
    target = source.with_name(prefix + '.' + sha256(source.read_bytes()).hexdigest()[:10] + '.' + ext)
    if source != target:
        assert not target.exists() and source.name in text, source
        changed[source] = target

def update(s):
    for source,target in changed.items():
        s = s.replace('assets/'+source.name, 'assets/'+target.name)
    return s

for page in pages:
    content = page.read_text()
    assert all(('assets/'+name.name) in content for name in changed), page
for source,target in changed.items():
    source.rename(target)
for page in pages:
    content = page.read_text()
    if update(content) != content:
        page.write_text(update(content))
text = update(text)
blank = re.sub(r"const VERSION = '[^']+';", "const VERSION = '';", text)
manifest = json.loads(re.search(r'^const SHELL = (.*);$',blank,re.M).group(1))
digest = sha256(blank.encode())
for url in manifest:
    digest.update((root / ('index.html' if url=='./' else url)).read_bytes())
version = digest.hexdigest()[:12]
sw.write_text(blank.replace("const VERSION = '';",f"const VERSION = '{version}';"))
print(f'{len(changed)} assets renamed, {len(pages)} routes, cache {version}')
