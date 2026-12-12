#!/usr/bin/env python3
"""Inline everything in portfolio-src into one self-contained index.html."""
import base64, pathlib, re, sys

src = pathlib.Path(__file__).parent / "portfolio-src"
out = pathlib.Path(__file__).parent / "dist"
out.mkdir(exist_ok=True)

html = (src / "index.html").read_text(encoding="utf-8")
css = (src / "assets/styles.css").read_text(encoding="utf-8")
js = (src / "assets/app.js").read_text(encoding="utf-8")

html = html.replace(
    '<link rel="stylesheet" href="assets/styles.css" />',
    "<style>\n" + css + "\n</style>",
)
html = html.replace(
    '<script src="assets/app.js" defer></script>',
    "<script defer>\n" + js + "\n</script>",
)

def inline_img(m):
    rel = m.group(1)
    p = src / rel
    if not p.exists():
        print("missing", p, file=sys.stderr)
        return m.group(0)
    mime = "image/webp" if p.suffix == ".webp" else "image/png"
    b64 = base64.b64encode(p.read_bytes()).decode()
    return 'src="data:%s;base64,%s"' % (mime, b64)

html = re.sub(r'src="(assets/img/[^"]+)"', inline_img, html)

(out / "index.html").write_text(html, encoding="utf-8")
print("built", (out / "index.html").stat().st_size, "bytes")
print("leftover refs:", re.findall(r'assets/[a-z0-9./]+', html))
