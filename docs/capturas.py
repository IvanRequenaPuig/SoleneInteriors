"""Regenera las capturas del README.
Uso:  pip install playwright && playwright install chromium && python docs/capturas.py
Con --sin-fotos usa fondos lisos (cuando no hay acceso a las imágenes)."""
import sys, pathlib
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
out = root / 'docs' / 'capturas'
out.mkdir(exist_ok=True)
STUB = ".layer-empty{background:#d9d4cc!important}.layer-reveal{background:#3f8f86!important}"

with sync_playwright() as p:
    browser = p.chromium.launch()
    for name, w, h, menu in [('escritorio', 1440, 900, False), ('tablet', 820, 1000, False),
                             ('movil', 390, 780, False), ('menu-movil', 390, 780, True)]:
        page = browser.new_page(viewport={'width': w, 'height': h})
        page.goto((root / 'index.html').as_uri())
        if '--sin-fotos' in sys.argv:
            page.add_style_tag(content=STUB)
        page.mouse.move(w * .68, h * .56)
        page.wait_for_timeout(3500)
        if menu:
            page.click('.burger')
            page.wait_for_timeout(1200)
        page.screenshot(path=str(out / f'{name}.png'))
        page.close()
    browser.close()
