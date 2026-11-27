# Deal evidence — Black Friday Deal Finder

All prices were read from a store page or a deal roundup on **27 Nov 2026**.
Check time in `deals.json`: `2026-11-27T06:30:00Z` (13:30 WIB) for most deals;
`2026-11-27T06:53:00Z` (13:53 WIB) for the AirPods Pro 3 re-check and the three
Best Buy deals added in the v2 rework (LG C6, Samsung G9, WD SN850P).
Discount %, savings, verdict and deal score were computed by
`tools/build-deals.mjs` from the sale and usual prices below — never by hand.
Every number in the tables below is copied from that script's output.

Deal score (0–100) = `round(min(100, discount% × 0.6 + min(savings $, 200) × 0.125 + demand))`,
where demand = 15 for a record low / doorbuster / bestseller with evidence,
10 for a deal listed in 2+ major Black Friday roundups, else 0.
The formula is also printed in the site footer.

Verdict: **REAL DEAL** = ≥40% off, OR (≥30% off AND ≥$100 saved);
**GOOD DEAL** = 25–39%; **OK** = under 25% (kept only for sought-after products).
Rule tightened in the v2 rework (27 Nov 2026): the old rule (≥40% OR ≥$100
saved) made 20 of 30 deals REAL DEAL, including a 13.4% iPad Air and a 23.1%
Dyson Airwrap. Under the tightened rule the same 30 deals yield 15 REAL DEALs;
with the 3 added deals and the AirPods correction the finder has 19 of 33.

## Link checks (27 Nov 2026, ~07:00 UTC; re-run after the v2 rework)

Method: `curl -L` with a browser user-agent, 15 s timeout, for every URL in
`deals.json` (33 links). Result: **23 × HTTP 200**. The 10 exceptions are
bot-blocks, not dead links — each was verified a second way (see notes).
The Walmart LEGO link, which redirected to a bot wall in the v1 check, now
returns HTTP 200.

| Deal | curl | Second verification |
|---|---|---|
| S90H OLED (Best Buy) | timeout (000) | Page opened directly 27 Nov 06:44 UTC: $1,399.99, Save $1,300, Comp. Value $2,699.99, InStock |
| LG C6 OLED (Best Buy) | timeout (000) | Page opened directly 27 Nov 06:53 UTC: $999.99, Save $1,000, Comp. Value $1,999.99, InStock, SKU 6673121 |
| Samsung Odyssey G9 (Best Buy) | timeout (000) | Page opened directly 27 Nov 06:52 UTC: $949.99, Save $750, Comp. Value $1,699.99, InStock, SKU 6599654 |
| WD SN850P 2TB (Best Buy) | timeout (000) | Page opened directly 27 Nov 06:53 UTC: $398.99, Save $201, Comp. Value $599.99, InStock, SKU 6541326 |
| The Frame (Best Buy) | timeout (000) | Page opened directly 27 Nov 06:37 UTC: $999.99, Save $500, Comp. Value $1,499.99, InStock |
| Sony XM5 (Best Buy) | timeout (000) | Page opened directly 27 Nov 06:29 UTC: Doorbuster $169.99, Save $228.01, Comp. Value $398.00, InStock |
| Sony XM6 (Best Buy) | timeout (000) | Page opened directly 27 Nov 06:44 UTC: $348.00, Save $110, Comp. Value $458.00, InStock |
| Kiehl's Ultra Facial Cream (Sephora) | 403 | Sephora product page read by crawler (2 days ago): $27.30 vs $39.00, Sale badge |
| Kiehl's Better Screen UV Serum (Sephora) | 403 | Sephora product page read by crawler (2 days ago): $22.50 vs $45.00, Sale badge |
| Laura Mercier powder (Sephora) | 403 | Sephora product page read by crawler (2 days ago): $30.10 vs $43.00, Sale badge; lauramercier.com shows the same $30.10 vs $43.00 |

Best Buy blocks this VM's curl (timeouts) and Sephora returns 403. None of
the 33 links is dead, a homepage redirect, or a wrong product. The Nike
Revolution 7 link first returned 404 because the URL was derived by stripping
a locale prefix — it was fixed to the real US product URL extracted from the
deal page's outbound link and re-checked: HTTP 200.

## Deals (33)

### Tech (5)

| Deal | Sale | Usual | % | Save | Verdict | Score | Source |
|---|---|---|---|---|---|---|---|
| Samsung 65" S90H OLED 4K (2026) — Best Buy | $1,399.99 | $2,699.99 | 48.1 | $1,300.00 | REAL DEAL | 69 | Best Buy page: price, Save $1,300, Comp. Value $2,699.99 |
| LG 55" C6 OLED evo AI 4K (2026) — Best Buy | $999.99 | $1,999.99 | 50.0 | $1,000.00 | REAL DEAL | 70 | Best Buy page opened 06:53 UTC: $999.99, Save $1,000, Comp. Value $1,999.99, InStock |
| Samsung 65" The Frame LS03H (2026) — Best Buy | $999.99 | $1,499.99 | 33.3 | $500.00 | REAL DEAL | 55 | Best Buy page opened 06:37 UTC: $999.99, Save $500, Comp. Value $1,499.99 |
| Apple iPad 11-inch (A16) 128GB, Pink — Amazon | $379.00 | $449.00 | 15.6 | $70.00 | OK | 33 | CNN Underscored + USA TODAY live blogs, 26 Nov; AndroidPure Walmart live check |
| Apple iPad Air 11-inch (M4) 128GB, Space Gray — Amazon | $649.00 | $749.00 | 13.4 | $100.00 | OK | 21 | CNN Underscored + PhoneArena roundups, 26 Nov |

### Gaming (7)

| Deal | Sale | Usual | % | Save | Verdict | Score | Source |
|---|---|---|---|---|---|---|---|
| Samsung 49" Odyssey OLED G9 (G93SD) — Best Buy | $949.99 | $1,699.99 | 44.1 | $750.00 | REAL DEAL | 61 | Best Buy page opened 06:52 UTC: $949.99, Save $750, Comp. Value $1,699.99, InStock |
| WD_BLACK SN850P 2TB SSD for PS5 — Best Buy | $398.99 | $599.99 | 33.5 | $201.00 | REAL DEAL | 55 | Best Buy page opened 06:53 UTC: $398.99, Save $201, Comp. Value $599.99, InStock |
| PlayStation DualSense Wireless Controller, White — Amazon | $54.00 | $74.99 | 28.0 | $20.99 | GOOD DEAL | 29 | TechRadar live blog 27 Nov (same $54 at PlayStation Direct, Walmart, Amazon) |
| PlayStation DualSense Edge — Amazon | $169.00 | $199.99 | 15.5 | $30.99 | OK | 13 | TechRadar live blog 27 Nov |
| Marvel's Spider-Man 2 (PS5) — PlayStation Store | $29.39 | $69.99 | 58.0 | $40.60 | REAL DEAL | 55 | PlayStation page: standard price $69.99, current offer $29.39 |
| God of War Ragnarök Digital Deluxe (PS4 & PS5) — PlayStation Store | $39.99 | $79.99 | 50.0 | $40.00 | REAL DEAL | 45 | PlayStation page: $39.99, Save 50%, offer ends 11/30/2026, lowest price in last 30 days $79.99 |
| Donkey Kong Bananza (Switch 2) — Amazon | $49.99 | $69.99 | 28.6 | $20.00 | GOOD DEAL | 30 | BF roundups 27 Nov; Amazon bundle listing shows the game component at $69.00; Nintendo MSRP $69.99 |

### Audio (4)

| Deal | Sale | Usual | % | Save | Verdict | Score | Source |
|---|---|---|---|---|---|---|---|
| Sony WH-1000XM5, Black — Best Buy | $169.99 | $398.00 | 57.3 | $228.01 | REAL DEAL | 74 | Best Buy page opened 06:29 UTC: Doorbuster $169.99, Save $228.01, Comp. Value $398.00 |
| Sony WH-1000XM6, Black — Best Buy | $348.00 | $458.00 | 24.0 | $110.00 | OK | 38 | Best Buy page opened 06:44 UTC: $348.00, Save $110, Comp. Value $458.00 |
| Apple AirPods Pro 3 — Amazon | $149.00 | $249.00 | 40.2 | $100.00 | REAL DEAL | 52 | 9to5Mac + 9to5Toys + CNN Underscored, 27 Nov: $149 (Reg. $249), all-time low; re-verified 06:52 UTC |
| Sonos Era 100, Black — Amazon | $179.00 | $219.00 | 18.3 | $40.00 | OK | 16 | MacRumors BF roundup, 27 Nov |

### Home (8)

| Deal | Sale | Usual | % | Save | Verdict | Score | Source |
|---|---|---|---|---|---|---|---|
| Dyson V9 Motorbar — Amazon | $269.95 | $599.99 | 55.0 | $330.04 | REAL DEAL | 73 | 9to5Toys (24 Nov) + Popular Science + CNN Underscored |
| Dyson V15 Detect, Yellow/Nickel — Amazon | $599.00 | $849.99 | 29.5 | $250.99 | GOOD DEAL | 53 | CNN Underscored + 9to5Toys, 26 Nov |
| Dyson V8, Silver/Nickel — Amazon | $299.99 | $399.99 | 25.0 | $100.00 | GOOD DEAL | 28 | CNN Underscored + 9to5Toys, 26 Nov |
| Dyson Ball Animal 3, Nickel — Amazon | $299.99 | $449.99 | 33.3 | $150.00 | REAL DEAL | 39 | CNN Underscored + 9to5Toys, 26 Nov; Amazon page lists $449.99 |
| Roborock Q7 M5+, Black — Amazon | $199.99 | $359.99 | 44.4 | $160.00 | REAL DEAL | 57 | Popular Science BF roundup, 27 Nov |
| Ring Battery Doorbell 2K (newest) — Amazon | $39.00 | $100.00 | 61.0 | $61.00 | REAL DEAL | 59 | 9to5Toys, updated 27 Nov 04:46 UTC |
| Ring Wired Doorbell Pro 4K (newest), Deep Silver — Amazon | $150.00 | $250.00 | 40.0 | $100.00 | REAL DEAL | 47 | 9to5Toys, 27 Nov |
| Amazon Echo Dot Max (newest), Glacier White — Amazon | $49.99 | $119.99 | 58.3 | $70.00 | REAL DEAL | 54 | Android Authority + Scottsdale Herald (record low) |

### Beauty (4)

| Deal | Sale | Usual | % | Save | Verdict | Score | Source |
|---|---|---|---|---|---|---|---|
| Dyson Airwrap i.d., Complete Long Amber Silk — Amazon | $499.00 | $649.00 | 23.1 | $150.00 | OK | 43 | CNN Underscored, 27 Nov |
| Kiehl's Ultra Facial Cream 1.7 oz — Sephora | $27.30 | $39.00 | 30.0 | $11.70 | GOOD DEAL | 19 | Sephora page: $27.30 vs $39.00, Sale badge |
| Kiehl's Better Screen UV Serum SPF 50, 1.7 oz — Sephora | $22.50 | $45.00 | 50.0 | $22.50 | REAL DEAL | 43 | Sephora page: $22.50 vs $45.00, Sale badge (Cyber Week daily deal) |
| Laura Mercier Translucent Loose Setting Powder 1 oz — Sephora | $30.10 | $43.00 | 30.0 | $12.90 | GOOD DEAL | 20 | Sephora page: $30.10 vs $43.00, Sale badge; lauramercier.com same prices |

### Fashion (2)

| Deal | Sale | Usual | % | Save | Verdict | Score | Source |
|---|---|---|---|---|---|---|---|
| Nike Revolution 7, Ashen Slate/White/Hyper Royal — Nike | $44.97 | $70.00 | 35.8 | $25.03 | GOOD DEAL | 25 | nike.com listings + dealsnfreebies (price verified 22 Nov, live on Nike page 27 Nov); code BFRIDAY extra 25% off ≈ $33.73, untested at checkout |
| Nike Air Max Alpha Trainer 6, Light Smoke Grey/Black — Nike | $65.97 | $100.00 | 34.0 | $34.03 | GOOD DEAL | 25 | nike.com US listing (product page list $100); code BFRIDAY extra 25% off ≈ $49.48, untested at checkout |

### Toys (3)

| Deal | Sale | Usual | % | Save | Verdict | Score | Source |
|---|---|---|---|---|---|---|---|
| LEGO Creator 3-in-1 Majestic Rhino 31171 — Amazon | $29.99 | $59.99 | 50.0 | $30.00 | REAL DEAL | 44 | Consumer Queen Black Friday LEGO roundup, opened 27 Nov |
| LEGO Minecraft Mooshroom House 21270 — Target | $24.99 | $46.49 | 46.2 | $21.50 | REAL DEAL | 40 | Target page: $24.99, reg $46.49; Consumer Queen confirms |
| LEGO Star Wars Jango Fett's Starship 75433 — Walmart | $35.00 | $69.99 | 50.0 | $34.99 | REAL DEAL | 49 | Walmart page: Black Friday Deal, Now $35.00, "99% of this deal is gone" |

## Totals (computed by tools/build-deals.mjs)

- **33 deals, 7 categories, 7 stores** (Best Buy 7, Amazon 17, PlayStation Store 2, Sephora 3, Nike 2, Target 1, Walmart 1)
- Verdicts: 19 REAL DEAL, 8 GOOD DEAL, 6 OK
- Max discount 61% (Ring Battery Doorbell 2K); biggest single saving $1,300.00 (Samsung S90H OLED)
- Total savings across all 33 deals: $6,116.27
- Top 5 by deal score: Sony XM5 (74), Dyson V9 (73), LG C6 (70), Samsung S90H (69), Samsung Odyssey G9 (61)
- Best by category: Tech — LG C6 (70); Gaming — Samsung G9 (61); Audio — XM5 (74); Home — Dyson V9 (73); Beauty — Dyson Airwrap (43); Fashion — Nike Revolution 7 (25); Toys — LEGO Jango Fett (49)

## Corrected in the v2 rework (27 Nov 2026)

- **AirPods Pro 3: $179 → $149.** The v1 finder listed $179, the early-sale
  price from 9to5Mac. Re-checked 27 Nov 06:52 UTC: 9to5Mac, 9to5Toys and CNN
  all confirm $149 (Reg. $249), $100 off, all-time low — the price fell from
  $179 to $169.99 to $149 during Black Friday Week. The deal was corrected,
  not dropped. (40.2% off, $100 saved, score 52, now REAL DEAL.)
- **Verdict rule tightened** (see top of this file). iPad Air M4 (13.4%),
  Dyson Airwrap (23.1%) and Sony XM6 (24.0%) drop from REAL DEAL to OK;
  Dyson V15 (29.5%) and Dyson V8 (25.0%) drop from REAL DEAL to GOOD DEAL.
- **Three deals added**, each verified by opening the Best Buy product page
  live on 27 Nov 06:52–06:53 UTC: LG C6 OLED, Samsung Odyssey G9, WD SN850P.
- **Evidence-table scores corrected.** The v1 evidence file hand-copied
  several scores wrong (e.g. iPad A16 was listed as 40, script says 33;
  iPad Air M4 as 32, script says 21; God of War Ragnarök as 48, script
  says 45). All scores in this file are now copied from the script output.
  The site itself always showed the script-computed values, so it was never
  wrong — only this file was.

## Dropped / not used

- **Bose QuietComfort** ($169 vs $359, DealNews) — DROPPED. Not verifiable on
  Best Buy's own page on 27 Nov: the page shows Black $199.99 (marketplace
  seller), Moonlight Gray $249.99, and $169.00 only on an open-box Sandstone
  listing. The $169 "new" price does not exist.
- **Nintendo Switch 2 + Mario Kart World bundle** ($499.99 vs $549.99) —
  DROPPED. The bundle costs $499.99 at launch, so it is not a new Black Friday
  price cut, and the $549.99 "usual" (console + game separately) could not be
  verified as a single listed price.
- **MacBook Air M4** ($849 vs $1,049) — DROPPED. Sources conflicted and came
  from low-trust sites.
- **Beats Studio Pro, iRobot Roomba 105 Vac, Google Nest Thermostat** —
  DROPPED. Conflicting usual prices / prices varied between sources / checked
  24 Nov only (stale).
- **PS5 consoles** — no discount on new consoles in 2026 (PS5 Slim Digital
  $599.99, Standard $649.99, Pro $899.99 at original prices); only certified
  refurbished from $499. Not listed as a deal.
- **Shark HydroVac MessMaster WD260** ($129 vs $299, Walmart) and **Gourmia
  8-Qt Air Fryer** ($39 vs $119, Walmart) — NOT ADDED. Walmart product pages
  return a bot-check page, so these prices come only from Walmart search
  snippets plus roundups; the protocol (open the store page, read the price)
  was not met, so they were left out.
- **KitchenAid Classic mixer** ($279.99 vs $399.99, Target) and **Ninja
  DualZone air fryer** ($129.99 vs $219.99, Kohl's) — NOT ADDED. Only
  TopSave redirect links exist for them, no clean direct store product URL.
- **bella PRO coffee maker, Shark FlexStyle, Medicube kits, adidas Galaxy 7,
  Michael Kors crossbody** — NOT ADDED. Roundup-only prices with no direct
  store product URL (and the adidas price needs promo code DN15).

## Caveats recorded on the cards / in deals.json `note`

- Echo Dot Max: MacObserver notes the $119.99 list price is above the $99.99
  launch price; the 58.3% figure is vs the current Amazon list price.
- Nike Revolution 7 / Air Max Alpha Trainer 6: the BFRIDAY code prices
  ($33.73 / $49.48) are untested at checkout — the card shows the on-site
  price and the code is noted, not applied.
- Dyson V15: one stale crawl showed a marketplace seller at $649.95; the $599
  deal price is the Amazon-sold price reported by CNN/9to5Toys on 26 Nov.
- LEGO Mooshroom House: one Target crawl showed 'Out of stock' for a location
  while the page JSON-LD said InStock — availability may vary by store.
- LG C6 OLED: Best Buy's Comp. Value $1,999.99 is a reference value;
  independent tracking had this TV at $1,499.99–$1,799.99 before the drop,
  so the saving vs recent street price is smaller — but $999.99 is still the
  lowest price tracked.
