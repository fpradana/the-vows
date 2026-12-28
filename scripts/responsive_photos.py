"""Generate mobile photo variants and wire only the staged HTML."""
import re
import sys
from pathlib import Path
from PIL import Image

site = Path(sys.argv[1])
photos = site / "assets/photos"
out = photos / "640"
out.mkdir(exist_ok=True)
html = site / "index.html"
widths = {}
for source in sorted(photos.glob("*.webp")):
    with Image.open(source) as image:
        w, h = image.size
        if w <= 640:
            continue
        image.resize((640, round(h * 640 / w)), Image.Resampling.LANCZOS).save(out / source.name, "WEBP", quality=78)
        widths[source.name] = w

def responsive(match):
    name = match.group(1)
    if name not in widths:
        return match.group(0)
    return match.group(0) + f' srcset="assets/photos/640/{name} 640w, assets/photos/{name} {widths[name]}w" sizes="(max-width: 759px) 96vw, 60vw"'

content = html.read_text(encoding="utf-8")
content = re.sub(r'<img src="assets/photos/([^"/]+\.webp)"', responsive, content)
# Avoid a redundant original-image preload when responsive selection is active.
if "01.webp" in widths:
    content = re.sub(r'<link rel="preload" as="image" href="assets/photos/01\.webp"[^>]*>', '', content)
html.write_text(content, encoding="utf-8")
assert widths, "No responsive variants generated"
for name in widths:
    assert (out / name).stat().st_size > 0
print(f"Generated {len(widths)} variants, {sum(p.stat().st_size for p in out.glob('*.webp'))} bytes")
