"""Genera le immagini per le anteprime social (1200×630) degli articoli.

    python3 _tools/social_cards.py            # solo gli articoli senza immagine
    python3 _tools/social_cards.py --all      # rigenera tutto
    python3 _tools/social_cards.py moka       # solo i file che contengono «moka»

Scrive assets/social/<slug>.png, dove slug è il nome del file del post senza data,
e assets/social/home.jpg per la home. Ogni articolo le richiama nel front matter:

    image:
      path: /assets/social/<slug>.png
      width: 1200
      height: 630

Gli articoli che in `image:` indicano un'altra immagine (per esempio Harness) vengono saltati.
Richiede Pillow, fontTools e brotli (pip install pillow fonttools brotli);
se pngquant è installato, comprime le immagini.
"""

from __future__ import annotations

import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import yaml
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "social"
W, H = 1200, 630
PAD = 72
ICON = 400

BG = "#f5f2ec"
TEXT = "#222222"
MUTED = "#6b6b6b"
ACCENT = "#aa4326"
BRAND = "#e07a5f"


def woff2_to_ttf(name: str, tmp: Path) -> Path:
    out = tmp / name.replace(".woff2", ".ttf")
    if not out.exists():
        font = TTFont(ROOT / "assets" / "fonts" / name)
        font.flavor = None
        font.save(out)
    return out


def font(path: Path, size: int, weight: int) -> ImageFont.FreeTypeFont:
    f = ImageFont.truetype(str(path), size)
    f.set_variation_by_axes([weight])
    return f


def wrap(text: str, f: ImageFont.FreeTypeFont, width: int) -> list[str]:
    lines, line = [], ""
    for word in text.split():
        candidate = f"{line} {word}".strip()
        if f.getlength(candidate) <= width or not line:
            line = candidate
        else:
            lines.append(line)
            line = word
    if line:
        lines.append(line)
    return lines


def clamp(lines: list[str], n: int, f: ImageFont.FreeTypeFont, width: int) -> list[str]:
    if len(lines) <= n:
        return lines
    last = " ".join(lines[n - 1 :])
    while f.getlength(last + "…") > width and " " in last:
        last = last.rsplit(" ", 1)[0]
    return lines[: n - 1] + [last.rstrip(",;:.") + "…"]


def front_matter(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    match = re.match(r"---\n(.*?)\n---\n", text, re.S)
    return yaml.safe_load(match.group(1)) if match else {}


def icon_image(name: str, smooth: bool) -> Image.Image:
    im = Image.open(ROOT / "assets" / "pixel_art" / name).convert("RGBA")
    scale = ICON / max(im.size)
    size = (round(im.width * scale), round(im.height * scale))
    return im.resize(size, Image.LANCZOS if smooth else Image.NEAREST)


def card(meta: dict, fonts: dict[str, Path]) -> Image.Image:
    im = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(im)
    draw.rectangle([0, 0, W, 10], fill=BRAND)

    text_w = W - 2 * PAD
    if meta.get("pixel_icon"):
        icon = icon_image(meta["pixel_icon"], bool(meta.get("smooth_image")))
        x = W - PAD - ICON + (ICON - icon.width) // 2
        y = (H - icon.height) // 2 + 5
        im.paste(icon, (x, y), icon)
        text_w = W - 3 * PAD - ICON

    draw.text((PAD, PAD), "THE STACK TRACE", font=font(fonts["sans"], 24, 600), fill=ACCENT)

    title = str(meta.get("display_title") or meta["title"])
    for size in range(76, 43, -4):
        title_font = font(fonts["serif"], size, 620)
        lines = wrap(title, title_font, text_w)
        if len(lines) <= 3:
            break
    lines = clamp(lines, 4, title_font, text_w)
    y = PAD + 64
    line_h = round(title_font.size * 1.12)
    for line in lines:
        draw.text((PAD, y), line, font=title_font, fill=TEXT)
        y += line_h

    description = str(meta.get("description") or "").strip()
    if description:
        desc_font = font(fonts["sans"], 28, 400)
        room = (H - PAD - 48 - y - 18) // 40
        if room > 0:
            y += 18
            for line in clamp(wrap(description, desc_font, text_w), min(room, 3), desc_font, text_w):
                draw.text((PAD, y), line, font=desc_font, fill=MUTED)
                y += 40

    draw.text((PAD, H - PAD - 24), "loodsph.github.io", font=font(fonts["sans"], 24, 500), fill=MUTED)
    return im


def home_card() -> Image.Image:
    art = Image.open(ROOT / "assets" / "escher.webp").convert("RGBA")
    im = Image.new("RGB", art.size, "#fafafa")
    im.paste(art, (0, 0), art)
    scale = W / im.width
    im = im.resize((W, round(im.height * scale)), Image.LANCZOS)
    top = (im.height - H) // 2
    return im.crop((0, top, W, top + H))


def compress(path: Path) -> None:
    if shutil.which("pngquant"):
        subprocess.run(["pngquant", "--quality=70-90", "--force", "--ext", ".png", str(path)], check=False)


def main() -> None:
    args = sys.argv[1:]
    regenerate = "--all" in args
    filters = [a for a in args if not a.startswith("--")]
    OUT.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory() as tmp:
        fonts = {
            "serif": woff2_to_ttf("fraunces-latin-wght-normal.woff2", Path(tmp)),
            "sans": woff2_to_ttf("ibm-plex-sans-latin-wght-normal.woff2", Path(tmp)),
        }
        for post in sorted((ROOT / "_posts").glob("*.md")):
            slug = re.sub(r"^\d{4}-\d\d-\d\d-", "", post.stem)
            target = OUT / f"{slug}.png"
            meta = front_matter(post)
            image = (meta.get("image") or {}).get("path", f"/assets/social/{slug}.png")
            if image != f"/assets/social/{slug}.png" or (filters and not any(f in post.name for f in filters)):
                continue
            if target.exists() and not regenerate:
                continue
            card(meta, fonts).save(target, optimize=True)
            compress(target)
            print("scritta", target.relative_to(ROOT))

    home = OUT / "home.jpg"
    if regenerate or not home.exists():
        home_card().save(home, quality=85, optimize=True, progressive=True)
        print("scritta", home.relative_to(ROOT))


if __name__ == "__main__":
    main()
