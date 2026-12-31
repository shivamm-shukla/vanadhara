"""Puts the art into src/game.html and writes the finished index.html.

Run from anywhere: python3 src/build.py
"""
import base64
import re
from pathlib import Path

SRC = Path(__file__).resolve().parent
ASSETS = SRC / "assets"


def embed(match):
    name = match[1]
    data = ASSETS / f"{name}.json"
    if data.exists():
        return data.read_text()
    image = base64.b64encode((ASSETS / f"{name}.webp").read_bytes()).decode()
    return f"data:image/webp;base64,{image}"


html = re.sub(r"@@(\w+)@@", embed, (SRC / "game.html").read_text())
(SRC.parent / "index.html").write_text(html)
print(f"index.html written, {len(html) // 1024} KB")
