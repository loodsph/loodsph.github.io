"""Dopo la build Jekyll: python3 _tests/local_assets.py [_site]."""

import base64
import hashlib
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit


ROOT = Path(sys.argv[1] if len(sys.argv) > 1 else "_site").resolve()
ORIGIN = "https://blog.invalid/"
LINKS = {"stylesheet", "icon", "preload", "modulepreload", "prefetch", "preconnect", "dns-prefetch"}
ERRORS = set()


def check(source, url, integrity=None):
    if not url or url.startswith(("#", "data:", "blob:")):
        return
    target = urljoin(urljoin(ORIGIN, source.as_posix()), url)
    if not target.startswith(ORIGIN):
        ERRORS.add(f"{source} carica una risorsa esterna: {url}")
        return
    file = ROOT / unquote(urlsplit(target).path).lstrip("/")
    if file.is_dir():
        file = file / "index.html"
    if not file.is_file():
        ERRORS.add(f"{source} non trova {url}")
    elif integrity:
        algorithm, expected = integrity.split("-", 1)
        digest = hashlib.new(algorithm, file.read_bytes()).digest()
        if base64.b64encode(digest).decode() != expected:
            ERRORS.add(f"{source} ha un hash errato per {url}")


def stylesheet(source, css):
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    for url in re.findall(r"""(?:url\(\s*|@import\s+)['"]?([^'")\s]+)""", css, re.I):
        check(source, url)


class Assets(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.source = source

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        # I normali link alle fonti non causano richieste durante la lettura.
        if tag == "link" and LINKS.intersection(attrs.get("rel", "").lower().split()):
            check(self.source, attrs.get("href"), attrs.get("integrity"))
        check(self.source, attrs.get("src"), attrs.get("integrity"))
        check(self.source, attrs.get("poster"))
        if tag == "object":
            check(self.source, attrs.get("data"))
        for candidate in attrs.get("srcset", "").split(","):
            if candidate.strip():
                check(self.source, candidate.split()[0])
        stylesheet(self.source, attrs.get("style", ""))

    def handle_data(self, data):
        if self.lasttag == "style":
            stylesheet(self.source, data)


if not (ROOT / "index.html").is_file():
    sys.exit(f"Build Jekyll assente in {ROOT}")
pages = list(ROOT.rglob("*.html"))
for page in pages:
    Assets(page.relative_to(ROOT)).feed(page.read_text(encoding="utf-8"))
for css in ROOT.rglob("*.css"):
    stylesheet(css.relative_to(ROOT), css.read_text(encoding="utf-8"))
if ERRORS:
    sys.exit("\n".join(sorted(ERRORS)))
print(f"Risorse HTML e CSS locali verificate su {len(pages)} pagine.")
