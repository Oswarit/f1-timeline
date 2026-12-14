"""Small deterministic tests, no network and no production writes."""
from datetime import datetime, timezone
from pathlib import Path
import tempfile, sys
from unittest.mock import patch
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
import update_news as n
now=datetime(2026,12,14,15,tzinfo=timezone.utc)
row='<item><title>Aston Martin ends Ondas sponsorship</title><link>https://www.autosport.com/f1/news/item/?utm_source=rss</link><pubDate>Sun, 13 Dec 2026 10:00:00 +0000</pubDate></item>'
raw=('<rss><channel>'+row*2+'</channel></rss>').encode()
rows=n.parse_items(raw,now,'Autosport')
assert len(rows)==2 and '?' not in rows[0]['url']
news=n.make_snapshot(rows,{},now)
assert len([i for i in news['items'] if 'Ondas' in i['title']])==1
assert n.make_snapshot(rows,news,now)==news
for payload in [b'',b'<rss/>',raw.replace(b'2026',b'2025'),raw.replace(b'2026',b'2027')]:
 try:n.parse_items(payload,now,'Autosport')
 except ValueError:pass
 else:raise AssertionError(payload)
with tempfile.TemporaryDirectory() as d:
 p=Path(d)/'news.json'
 n.write_atomic(p,news)
 saved=p.read_bytes()
 with patch.object(sys,'argv',['test','--output',str(p)]), patch.object(n,'download',side_effect=OSError('simulated outage')):
  assert n.main()==1 and p.read_bytes()==saved
print('RSS fallback, dedup and date window OK')
