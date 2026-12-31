"""Writes the finished index.html from src/game.html.

The art stays in separate files, so the page itself is small enough for
link previews (X reads at most 2 MB of a page) and browsers can cache the rest.
Run from anywhere: python3 src/build.py
"""
import hashlib
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ART = ROOT / "art"
used = []


def address(path):
    version = hashlib.sha1(path.read_bytes()).hexdigest()[:8]
    return f"art/{path.name}?v={version}"


def link(match):
    data = ART / f"{match[1]}.json"
    if data.exists():
        used.append(f'<link rel="preload" as="fetch" crossorigin href="{address(data)}">')
        return f"await (await fetch('{address(data)}')).json()"
    sound = ART / f"{match[1]}.mp3"
    if sound.exists():
        return address(sound)
    image = ART / f"{match[1]}.webp"
    used.append(f'<link rel="preload" as="image" href="{address(image)}">')
    return address(image)


html = re.sub(r"@@(\w+)@@", link, (ROOT / "src" / "game.html").read_text())
html = html.replace("</head>", "\n".join(used) + "\n</head>", 1)
(ROOT / "index.html").write_text(html)
size = (ROOT / "index.html").stat().st_size
assert size < 1_500_000, "index.html is too big for link previews"
print(f"index.html written, {size // 1024} KB")
