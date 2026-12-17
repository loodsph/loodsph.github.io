"""Controlla il front matter degli articoli: python3 _tests/posts.py

- ogni articolo ha lang (it/en), ref e solo categorie elencate in _data/categories.yml;
- ogni ref ha esattamente una versione italiana e una inglese;
- l'icona esiste e `image:` punta a un'immagine social esistente.
"""

import re
import sys
from collections import defaultdict
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
allowed = set(yaml.safe_load((ROOT / "_data" / "categories.yml").read_text(encoding="utf-8")))
errors = []
langs = defaultdict(list)

posts = sorted((ROOT / "_posts").glob("*.md"))
for post in posts:
    text = post.read_text(encoding="utf-8")
    match = re.match(r"---\n(.*?)\n---\n", text, re.S)
    if not match:
        errors.append(f"{post.name}: front matter mancante")
        continue
    meta = yaml.safe_load(match.group(1)) or {}

    lang, ref = meta.get("lang"), meta.get("ref")
    if lang not in ("it", "en"):
        errors.append(f"{post.name}: lang deve essere it o en, non {lang!r}")
    if not ref:
        errors.append(f"{post.name}: ref mancante")
    else:
        langs[ref].append(lang)

    categories = meta.get("categories") or []
    if not categories:
        errors.append(f"{post.name}: nessuna categoria")
    for category in categories:
        if category not in allowed:
            errors.append(f"{post.name}: categoria {category!r} non presente in _data/categories.yml")

    icon = meta.get("pixel_icon")
    if icon and not (ROOT / "assets" / "pixel_art" / icon).exists():
        errors.append(f"{post.name}: icona assets/pixel_art/{icon} mancante")

    image = meta.get("image") or {}
    path = image.get("path") if isinstance(image, dict) else image
    if not path:
        errors.append(f"{post.name}: manca image: con l'anteprima social (python3 _tools/social_cards.py)")
    elif not (ROOT / path.lstrip("/")).exists():
        errors.append(f"{post.name}: immagine social {path} mancante (python3 _tools/social_cards.py)")

for ref, found in sorted(langs.items()):
    if sorted(found) != ["en", "it"]:
        errors.append(f"ref {ref!r}: lingue trovate {sorted(found)}, servono it ed en")

if errors:
    print("\n".join(errors))
    sys.exit(1)
print(f"Front matter verificato su {len(posts)} articoli.")
