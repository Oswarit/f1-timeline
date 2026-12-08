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
MAX_RSS_BYTES = 2 * 1024 * 1024
MAX_PER_SOURCE = 20
HOSTS = {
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
        return urlunsplit(("https", parts.hostname.removeprefix("www."), parts.path.rstrip("/") + "/", query, ""))
    except (AttributeError, KeyError, ValueError):
        return None


class FeedRedirectHandler(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, new_url):
        if not canonical_url(new_url, SOURCE):
            raise URLError("RSS redirected outside the approved publisher")
        return super().redirect_request(req, fp, code, msg, headers, new_url)


def download():
    req = Request(RSS_URL, headers={
        "User-Agent": "F1 Timeline RSS reader (+https://oswarit.github.io/f1-timeline/)",
        "Accept": "application/rss+xml, application/xml, text/xml;q=0.9",
    })
    with build_opener(FeedRedirectHandler()).open(req, timeout=15) as response:
        return response.read(MAX_RSS_BYTES + 1)


def parse_items(raw, now):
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
            url = canonical_url(row.findtext("link", ""), SOURCE)
            date = parsedate_to_datetime(row.findtext("pubDate", ""))
        except (ValueError, TypeError, OverflowError):
            continue
        if not date.tzinfo or date > now + timedelta(hours=2) or not url or not 5 <= len(title) <= 250:
            continue
        if "<" in title or ">" in title or OFF_TOPIC.search(title):
            continue
        items.append({
            "title": title,
            "url": url,
            "publishedAt": date.astimezone(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
            "source": SOURCE,
            "kind": "rumour" if RUMOUR.search(title) else "media",
        })
    if not items:
        raise ValueError("The feed contains no valid F1 entries")
    return items


def make_snapshot(raw, previous, now):
    incoming = parse_items(raw, now)
    prior = previous.get("items", [])
    # A cached/lagging provider may briefly serve an older edition.
    # Retain recent stories absent from the returned feed and prefer freshly received metadata for the same URL.
    by_url = {item["url"]: item for item in prior}
    by_url.update({item["url"]: item for item in incoming})
    ordered = sorted(by_url.values(), key=lambda item: (item["publishedAt"], item["url"]), reverse=True)
    titles = set()
    counts = {}
    limited = []
    for item in ordered:
        source = item["source"]
        title = item["title"].casefold()
        if title in titles or counts.get(source, 0) >= MAX_PER_SOURCE:
            continue
        titles.add(title)
        counts[source] = counts.get(source, 0) + 1
        limited.append(item)
    if limited == prior:
        return previous
    return {"version": 1, "updatedAt": now.isoformat(timespec="seconds").replace("+00:00", "Z"), "items": limited}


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
        raw = args.input.read_bytes() if args.input else download()
        snapshot = make_snapshot(raw, previous, datetime.now(timezone.utc))
        if snapshot != previous:
            write_atomic(args.output, snapshot)
        print(f"{len(snapshot['items'])} entries; {'snapshot updated' if snapshot != previous else 'snapshot unchanged'}")
        return 0
    except (ElementTree.ParseError, OSError, UnicodeError, ValueError, TypeError, KeyError) as error:
        print(f"F1 News: {error}; last valid snapshot kept.", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
