"""Publish a small, attributed F1 headlines snapshot from an approved RSS feed."""
import argparse
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from html import unescape
import json
from pathlib import Path
import re
import sys
import tempfile
from urllib.error import URLError
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener
from xml.etree import ElementTree

SOURCE = "Formula1News.co.uk"
RSS_URL = "https://formula1news.co.uk/feed/"
FEEDS = {SOURCE: RSS_URL, "Autosport": "https://www.autosport.com/rss/feed/f1/"}
MAX_RSS_BYTES = 2 * 1024 * 1024
HOSTS = {
    "Autosport": {"www.autosport.com", "autosport.com"},
    "Formula 1": {"www.formula1.com"},
    "Sky News": {"news.sky.com"},
    "Aston Martin": {"www.astonmartinf1.com"},
    SOURCE: {"formula1news.co.uk", "www.formula1news.co.uk"},
    "FIA": {"fia.com", "www.fia.com"},
    "Mercedes-Benz Media": {"media.mercedes-benz.com"},
}
RUMOUR = re.compile(r"\brumou?rs?\b|\breportedly\b|\bspeculation\b|\bunconfirmed\b", re.I)
OFF_TOPIC = re.compile(r"\b(?:dating rumours?|girlfriends?|kardashians?)\b", re.I)


def canonical_url(value, source):
    try:
        parts = urlsplit(value.strip())
        if (parts.scheme != "https" or parts.hostname not in HOSTS[source]
                or parts.username or parts.password or parts.port is not None
                or len(parts.path) < 2):
            return None
        query = urlencode([
            (key, val) for key, val in parse_qsl(parts.query, keep_blank_values=True)
            if not key.lower().startswith("utm_") and key.lower() not in {"fbclid", "gclid", "mc_cid", "mc_eid"}
        ])
        host = parts.hostname.removeprefix("www.") if source == SOURCE else parts.hostname
        return urlunsplit(("https", host, parts.path, query, ""))
    except (AttributeError, KeyError, ValueError):
        return None


class FeedRedirectHandler(HTTPRedirectHandler):
    def __init__(self, source):
        super().__init__()
        self.source = source

    def redirect_request(self, req, fp, code, msg, headers, new_url):
        if not canonical_url(new_url, self.source):
            raise URLError("RSS redirected outside the approved publisher")
        return super().redirect_request(req, fp, code, msg, headers, new_url)


def download(source=SOURCE):
    req = Request(FEEDS[source], headers={
        "User-Agent": "F1 Timeline RSS reader (+https://oswarit.github.io/f1-timeline/)",
        "Accept": "application/rss+xml, application/xml, text/xml;q=0.9",
    })
    with build_opener(FeedRedirectHandler(source)).open(req, timeout=45) as response:
        return response.read(MAX_RSS_BYTES + 1)


def parse_items(raw, now, source=SOURCE):
    if not raw or len(raw) > MAX_RSS_BYTES:
        raise ValueError("Invalid RSS size")
    # Decode before checking declarations. Reject DTDs/entities, including UTF-16/NUL
    # encodings that would otherwise evade a raw ASCII declaration check.
    xml = raw.decode("utf-8-sig")
    if "\x00" in xml or re.search(r"<!\s*(?:DOCTYPE|ENTITY)\b", xml, re.I):
        raise ValueError("DTD and XML entity declarations are forbidden")
    root = ElementTree.fromstring(xml)
    rows = root.findall("./channel/item") if root.tag == "rss" else []
    items = []
    for row in rows:
        try:
            title = " ".join(unescape(row.findtext("title", "")).split())
            url = canonical_url(row.findtext("link", ""), source)
            date = parsedate_to_datetime(row.findtext("pubDate", ""))
        except (ValueError, TypeError, OverflowError):
            continue
        if not date.tzinfo or date > now or date < now - timedelta(days=14) or not url or not 5 <= len(title) <= 250:
            continue
        if "<" in title or ">" in title or OFF_TOPIC.search(title):
            continue
        items.append({
            "title": title,
            "url": url,
            "publishedAt": date.astimezone(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
            "source": source,
            "kind": "rumour" if RUMOUR.search(title) else "media",
        })
    if not items:
        raise ValueError("The feed contains no valid F1 entries")
    return items


def topic(title):
    low = title.lower()
    if "ondas" in low and "aston" in low:
        return "ondas-end"
    if "vasseur" in low and re.search("resign|depart|leaves|steps down", low):
        return "vasseur-exit"
    if "wheatley" in low and "aston" in low:
        return "wheatley-arrival"
    return re.sub(r"[^a-zа-я0-9]+", "", low)


def make_snapshot(incoming, previous, now):
    prior = previous.get("items", [])
    editions = json.loads(Path(__file__).with_name("editorial.json").read_text())
    by_url = {i["url"]: i for i in prior + incoming + editions}
    approved = {i["url"] for i in editions}
    valid = []
    for item in by_url.values():
        date = datetime.fromisoformat(item["publishedAt"].replace("Z", "+00:00"))
        if (now - timedelta(days=14) <= date.replace(tzinfo=timezone.utc) <= now
                and canonical_url(item["url"], item["source"])):
            valid.append(item)
    ordered = sorted(valid, key=lambda i: (i["url"] in approved, i["publishedAt"]), reverse=True)
    titles = set()
    limited = []
    for item in ordered:
        title = item.get("story") or topic(item["title"])
        if title in titles:
            continue
        titles.add(title)
        limited.append(item)
    limited.sort(key=lambda i: i["publishedAt"], reverse=True)
    limited = limited[:60]
    if not limited:
        raise ValueError("No current news")
    if limited == prior and previous.get("version") == 2:
        return previous
    return {"version": 2, "updatedAt": now.isoformat(timespec="seconds").replace("+00:00", "Z"), "items": limited}


def write_atomic(path, snapshot):
    payload = json.dumps(snapshot, ensure_ascii=False, separators=(",", ":")) + "\n"
    with tempfile.NamedTemporaryFile("w", dir=path.parent, encoding="utf-8", delete=False) as handle:
        handle.write(payload)
        temp = Path(handle.name)
    try:
        temp.chmod(0o644)
        temp.replace(path)
    finally:
        temp.unlink(missing_ok=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=Path("site/data/news.json"))
    parser.add_argument("--input", type=Path, help="Local RSS file for verification")
    args = parser.parse_args()
    try:
        previous = json.loads(args.output.read_text(encoding="utf-8")) if args.output.exists() else {}
        now = datetime.now(timezone.utc)
        incoming = []
        for source in ([SOURCE] if args.input else FEEDS):
            try:
                raw = args.input.read_bytes() if args.input else download(source)
                incoming.extend(parse_items(raw, now, source))
            except (OSError, ValueError, ElementTree.ParseError) as error:
                print(f"{source}: {error}", file=sys.stderr)
        if not incoming:
            raise ValueError("All RSS sources failed")
        snapshot = make_snapshot(incoming, previous, now)
        if snapshot != previous:
            write_atomic(args.output, snapshot)
        print(f"{len(snapshot['items'])} entries; {'snapshot updated' if snapshot != previous else 'snapshot unchanged'}")
        return 0
    except (ElementTree.ParseError, OSError, UnicodeError, ValueError, TypeError, KeyError) as error:
        print(f"F1 News: {error}; last valid snapshot kept.", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
