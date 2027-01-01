"""Writes index.html and game.js from src/game.html.

The page itself stays tiny so the start screen shows at once. The game code and
the art are separate files with a version in their address, so browsers keep them.
Run from anywhere: python3 src/build.py
"""
import hashlib
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ART = ROOT / "art"


def version(data):
    return hashlib.sha1(data).hexdigest()[:8]


def address(match):
    name = match[1]
    folder, name = (ART / "small", name[2:]) if name.startswith("s_") else (ART, name)
    for end in (".webp", ".mp3", ".bin"):
        path = folder / (name + end)
        if path.exists():
            return f"{path.relative_to(ROOT)}?v={version(path.read_bytes())}"
    raise SystemExit(f"missing art: {match[1]}")


html = re.sub(r"@@(\w+)@@", address, (ROOT / "src" / "game.html").read_text())
start = html.index('<script type="module">')
end = html.index("</script>", start)
code = html[start + len('<script type="module">'):end].strip() + "\n"
code = code.replace("'./lib/", "'./lib/")
(ROOT / "game.js").write_text(code)
html = html[:start] + f'<script type="module" src="game.js?v={version(code.encode())}"></script>' + html[end + 9:]

first = [f'<link rel="preload" as="image" fetchpriority="high" media="(orientation:{way})" href="{link}">'
         for way, link in zip(("portrait", "landscape"), re.findall(r"url\('(art/startw?\.webp[^']*)'\)", html))]
first.append('<link rel="modulepreload" href="./lib/three.module.min.js">')
first.append(f'<link rel="preload" as="fetch" crossorigin href="{re.search("art/models[^\']*", code)[0]}">')
html = html.replace("<style>", "\n".join(first) + "\n<style>", 1)
(ROOT / "index.html").write_text(html)
print(f"index.html {len(html) // 1024} KB, game.js {len(code) // 1024} KB")
