"""Take the 4 entry screenshots of the real site (1280x800 desktop, 390x844 phone).
Each shot is JPEG q85 so it stays under the 256 KiB cap; the first by name is
the cover. Waits for window.__shotReady before capturing.

Usage: python3 tools/shoot.py   (expects http.server on 127.0.0.1:8137 serving app/)
"""
import os
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8137/index.html"
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "screenshots")

SHOTS = [
    ("01-cover-home.jpg", 1280, 800, BASE, False),
    # Home = 9 deals (v3): a dense filtered view with the filter visibly active.
    ("02-filtered-home.jpg", 1280, 800, BASE + "#/?cat=Home&sort=discount", False),
    # "Dyson" = 5 deals: a dense search view with the term visibly in the box.
    ("03-search-dyson.jpg", 1280, 800, BASE + "#/?q=Dyson", False),
    # Mobile: capture at scroll 0 so the header (title + stats) is visible.
    # (v2 scrolled to .controls, which hid the header — that was the bug.)
    ("04-mobile-home.jpg", 390, 844, BASE, False),
]

os.makedirs(OUT, exist_ok=True)
with sync_playwright() as p:
    browser = p.chromium.launch()
    for name, w, h, url, _scroll in SHOTS:
        page = browser.new_page(viewport={"width": w, "height": h})
        page.goto(url)
        page.wait_for_function("window.__shotReady === true", timeout=15000)
        page.wait_for_timeout(400)
        path = os.path.join(OUT, name)
        page.screenshot(path=path, type="jpeg", quality=85)
        print(f"{name}: {os.path.getsize(path)} bytes")
        page.close()
    browser.close()
print("done")
