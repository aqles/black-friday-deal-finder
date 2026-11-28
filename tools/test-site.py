"""Section 11C site tests for the Black Friday deal finder.
Serves app/ over local HTTP (offline: no external requests expected) and
drives the real page with headless Chromium.

Usage: python3 tools/test-site.py   (expects http.server on 127.0.0.1:8137
serving app/, e.g. `cd app && python3 -m http.server 8137 --bind 127.0.0.1`)
Prints PASS/FAIL per test with the evidence. Exits 0 only if all pass.
"""
import re
import sys
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8137/index.html"
results = []


def check(name, ok, evidence=""):
    results.append((name, ok, evidence))
    print(f"[{'PASS' if ok else 'FAIL'}] {name}  {evidence}")


def card_titles(page):
    return page.locator(".deal h3").all_text_contents()


def card_badges(page):
    vals = []
    for t in page.locator(".deal .off-badge").all_text_contents():
        m = re.search(r"([\d.]+)%", t)
        vals.append(float(m.group(1)) if m else -1)
    return vals


def card_tags(page):
    return page.locator(".deal .tag").all_text_contents()


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1280, "height": 800})
        console_errors, page_errors, failed_reqs, all_reqs = [], [], [], []

        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: page_errors.append(str(e)))
        page.on("requestfailed", lambda r: failed_reqs.append(r.url))
        page.on("request", lambda r: all_reqs.append(r.url))

        # --- T1: offline load, full render, no errors, no external assets ---
        page.goto(BASE)
        page.wait_for_function("window.__shotReady === true", timeout=15000)
        n = page.locator(".deal").count()
        external = [u for u in all_reqs if not u.startswith("http://127.0.0.1:8137/")]
        check("T1 load: 33 deal cards render", n == 33, f"cards={n}")
        check("T1 load: no console errors", not console_errors, f"errors={console_errors}")
        check("T1 load: no page errors", not page_errors, f"errors={page_errors}")
        check("T1 load: no failed requests", not failed_reqs, f"failed={failed_reqs}")
        check("T1 load: every request is same-origin (offline)", not external, f"external={external}")

        # --- T2: search "AirPods" ---
        page.goto(BASE + "#/?q=AirPods")
        page.wait_for_function("window.__shotReady === true", timeout=15000)
        titles = card_titles(page)
        line = page.locator(".result-line").inner_text()
        check("T2 search AirPods: only matching deals", len(titles) == 1 and "AirPods" in titles[0],
              f"cards={len(titles)} titles={titles} line={line!r}")

        # --- T3: filter Tech + 40%+ (v3: 3 cards — S90H 48.1%, LG C6 50.0%, HP OmniBook 5 43.8%) ---
        page.goto(BASE + "#/?cat=Tech&min=40&sort=discount")
        page.wait_for_function("window.__shotReady === true", timeout=15000)
        titles = card_titles(page)
        badges = card_badges(page)
        tags = card_tags(page)
        check("T3 filter Tech+40%: only Tech deals at 40%+ off",
              len(titles) == 3 and all(t == "Tech" for t in tags) and all(b >= 40 for b in badges),
              f"cards={len(titles)} titles={titles} badges={badges} tags={tags}")

        # --- T3b: filter Home (the screenshot-02 state: v3 has 9 deals, incl. KitchenAid KSM55) ---
        page.goto(BASE + "#/?cat=Home&sort=discount")
        page.wait_for_function("window.__shotReady === true", timeout=15000)
        titles = card_titles(page)
        tags = card_tags(page)
        line = page.locator(".result-line").inner_text()
        check("T3b filter Home: 9 Home deals (screenshot 02 state)",
              len(titles) == 9 and all(t == "Home" for t in tags),
              f"cards={len(titles)} line={line!r}")

        # --- T3c: search "Dyson" (the screenshot-03 state: 5 deals) ---
        page.goto(BASE + "#/?q=Dyson")
        page.wait_for_function("window.__shotReady === true", timeout=15000)
        titles = card_titles(page)
        check("T3c search Dyson: 5 Dyson deals (screenshot 03 state)",
              len(titles) == 5 and all("Dyson" in t for t in titles),
              f"cards={len(titles)} titles={titles}")

        # --- T4: sort Biggest savings ---
        page.goto(BASE + "#/?sort=savings")
        page.wait_for_function("window.__shotReady === true", timeout=15000)
        titles = card_titles(page)
        check("T4 sort Biggest savings: first card is the largest $ saving (S90H, $1,300)",
              titles and "S90H" in titles[0], f"first={titles[0] if titles else None}")

        # --- T5: clear filters restores all ---
        page.goto(BASE + "#/?cat=Tech&min=40&sort=discount")
        page.wait_for_function("window.__shotReady === true", timeout=15000)
        page.click("#clear")
        page.wait_for_function("window.__shotReady === true", timeout=15000)
        n = page.locator(".deal").count()
        check("T5 clear filters: all 33 deals back", n == 33, f"cards={n}")

        # --- T6: no placeholders / typos markers / duplicate cards ---
        page.goto(BASE)
        page.wait_for_function("window.__shotReady === true", timeout=15000)
        body = page.locator("body").inner_text()
        bad_words = [w for w in ("lorem", "placeholder", "TODO", "TBD", "xxx", "undefined") if w.lower() in body.lower()]
        titles = card_titles(page)
        check("T6 no placeholder text", not bad_words, f"found={bad_words}")
        check("T6 no duplicate cards", len(titles) == len(set(titles)), f"cards={len(titles)} unique={len(set(titles))}")
        prices = page.locator(".deal .sale").all_text_contents()
        check("T6 every card shows a sale price", len(prices) == 33 and all(re.match(r"^\$\d", s.strip()) for s in prices),
              f"prices sample={prices[:3]}")
        scores = page.locator(".deal .score").all_text_contents()
        check("T6 every card shows a deal score", len(scores) == 33 and all("Deal score" in s for s in scores),
              f"scores sample={scores[:3]}")
        picks = page.locator(".pick").count()
        best = page.locator(".best").count()
        check("T6 Top 5 picks + Best-by-category strip (7) render", picks == 5 and best == 7,
              f"picks={picks} best={best}")

        browser.close()

    failed = [r for r in results if not r[1]]
    print(f"\n{len(results) - len(failed)}/{len(results)} tests passed")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
