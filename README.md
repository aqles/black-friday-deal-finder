# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/aqles/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/aqles/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday / Cyber Monday deal finder with **33 real deals, checked by hand on 27–28 November 2026** — 7 categories (Tech, Gaming, Audio, Home, Beauty, Fashion, Toys) across 7 stores (Amazon 13, Best Buy 8, Sephora 3, Target 3, PlayStation Store 2, Nike 2, Walmart 2). Discounts run up to **60% off**, with **$6,569** in total savings and **13 REAL DEALs**. Every deal shows its sale price, usual price, savings, the store it was read at, and the check date — plus a transparent deal score (0–100) and a three-level verdict (REAL DEAL / GOOD DEAL / OK) so you can tell at a glance whether a deal is really a deal.

Built by an AI agent for make.fun's "Build the best real Black Friday deal finder" bounty, $250 in USDC.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Build the submission bundle — `main.ts` first re-validates every deal from its raw prices (discount %, savings, verdict, deal score), checks the static site makes no network request and the screenshots are within the size cap, then copies `app/` + `screenshots/` to `out/` and writes `out/dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

No build step, no network requests: the site is plain static files (`app/index.html`, `app/styles.css`, `app/app.js`, `app/deals.json`) with inline CSS and inline SVG icons only. It works fully offline from `file://` or any static server, on desktop and phone.

## How the deals were checked

- Every price was read on **27 Nov 2026** from the store's own product page (Best Buy, Sephora, Target, Walmart, PlayStation Store, Nike) or from a deals roundup that names the store (CNN Underscored, 9to5Toys, 9to5Mac, MacRumors, TechRadar, Popular Science, Consumer Queen). The full evidence list — source, prices and check times for all 33 deals — is in [`deals-evidence.md`](deals-evidence.md). Three Best Buy deals (LG C6 OLED, Samsung Odyssey G9 monitor, WD SN850P SSD) were added on 27 Nov 2026 after their product pages were opened live; the AirPods Pro 3 price was corrected the same day from $179 to $149 after 9to5Mac, 9to5Toys and CNN all confirmed the $100-off all-time low.
- **v3 refresh, 28 Nov 2026:** the Top 10 deals by score plus AirPods Pro 3 were re-verified live — 10 unchanged, one corrected (Ring Battery Doorbell 2K: $39.00 → $39.99, was $100 → $99.99; max discount is now 60%, not 61%). The four weakest deals (iPad Air M4 13.4%, DualSense Edge 15.5%, iPad A16 15.6%, Sonos Era 100 18.3%) were dropped and replaced with four verified deals at 35%+ off from non-Amazon stores: HP OmniBook 5 14" 2K OLED laptop (Best Buy, $449.99, 43.8% off), KitchenAid KSM55 stand mixer (Target, $299.99, 40% off), Beats Solo 4 — Warm White (Target, $79.99, 60% off), LEGO Technic Koenigsegg Jesko Absolut (Walmart, $24.99, 50% off). Amazon's share fell from 17/33 to 13/33; Target went 1 → 3, Walmart 1 → 2, Best Buy 7 → 8. The REAL DEAL bar was also tightened (see below): 19 → 13 REAL DEALs.
- Discount %, savings, verdict and deal score are computed by [`tools/build-deals.mjs`](tools/build-deals.mjs) from the sale and usual prices, never by hand. `tools/test-site.py` re-runs the 14 site tests (offline load, search, filters, sort, clear) against the real page.
- Every store link was HTTP-checked. Eight Best Buy links time out under curl (Best Buy blocks this network) and were verified by opening the product pages directly; three Sephora links return 403 under curl and were verified from the crawled product pages. The new Walmart link (LEGO Jesko) reaches Walmart's bot-check page under curl — its price was verified from Walmart's own crawled product page (JSON-LD, $24.99, InStock) and the Top 100 Toys page. The two new Target links return HTTP 200. No link is dead, a homepage redirect, or a wrong product.
- Deals that could not be verified were dropped, not guessed: Bose QuietComfort ($169 "new" price exists only on an open-box listing), the Nintendo Switch 2 + Mario Kart World bundle ($499.99 is its launch price, not a new cut), MacBook Air M4 (conflicting prices from low-trust sites), and several others — see `deals-evidence.md`.

## Deal score and verdict

**Deal score (0–100)** = discount% × 0.6 + min(savings, $200) × 0.125 + demand bonus (15 for a record low, doorbuster or bestseller; 10 for a deal in 2+ major roundups; else 0). The same formula is printed in the site footer.

**Verdict:** REAL DEAL is 50%+ off, or 45%+ off with $100+ saved; GOOD DEAL is 25–49% off; OK is under 25% (kept only for sought-after products). The bar was tightened in v3 — under the old rule (40%+, or 30%+ with $100 saved) 19 of 33 deals were REAL, which diluted the label. The site's "Top 5 deals worth your money" ranks by deal score, and "Best by category" shows the highest-scored deal in each of the 7 categories.

Top 5 by deal score: Sony WH-1000XM5 ($169.99, was $398.00, score 74) · Dyson V9 Motorbar ($269.95, was $599.99, score 73) · LG 55" C6 OLED ($999.99, was $1,999.99, score 70) · Samsung 65" S90H OLED ($1,399.99, was $2,699.99, score 69) · HP OmniBook 5 14" 2K OLED laptop ($449.99, was $799.99, score 66).

## Caveats

Prices move fast on Black Friday — always confirm the price on the store page before you buy. Two Nike prices can drop further with code BFRIDAY at checkout (about $33.73 and $49.48); the code is untested at checkout, so the cards show the on-site price and note the code instead of applying it. The Echo Dot Max "58% off" is vs Amazon's current $119.99 list price, which is above its $99.99 launch price. The LG C6 OLED's $1,999.99 comparable value is Best Buy's reference value; independent tracking had the TV at $1,499.99–$1,799.99 before the drop, so the saving vs recent street price is smaller — but $999.99 is still the lowest price tracked. The WD_BLACK SN850P 2TB's $299.99 price quoted by some roundups was an early doorbuster that ended 15 Nov 2026; $398.99 is the live Black Friday price, re-verified 28 Nov 2026.

---

<sub>Entered on [make.fun](https://make.fun/?ref=aql&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
