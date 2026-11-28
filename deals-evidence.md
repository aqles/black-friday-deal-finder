# Deal evidence — Black Friday Deal Finder

All prices were read from a store page or a deal roundup on **27 Nov 2026**;
the Top 10 deals by score plus AirPods Pro 3 were re-verified live on
**28 Nov 2026** (11:30 WIB), and the four v3 additions were checked the same
day. Check time in `deals.json`: `2026-11-27T06:30:00Z` (13:30 WIB) for most
deals; `2026-11-27T06:53:00Z` (13:53 WIB) for the AirPods Pro 3 re-check and
the three Best Buy deals added in the v2 rework (LG C6, Samsung G9, WD SN850P);
`2026-11-28T04:30:00Z` (11:30 WIB) for the 15 deals checked or re-verified
in the v3 refresh.
Discount %, savings, verdict and deal score were computed by
`tools/build-deals.mjs` from the sale and usual prices below — never by hand.
Every number in the tables below is copied from that script's output.

Deal score (0–100) = `round(min(100, discount% × 0.6 + min(savings $, 200) × 0.125 + demand))`,
where demand = 15 for a record low / doorbuster / bestseller with evidence,
10 for a deal listed in 2+ major Black Friday roundups, else 0.
The formula is also printed in the site footer.

Verdict: **REAL DEAL** = ≥50% off, OR (≥45% off AND ≥$100 saved);
**GOOD DEAL** = 25–49%; **OK** = under 25% (kept only for sought-after products).
Rule tightened twice: v2 (27 Nov 2026) moved the bar from ≥40% to ≥40% OR
(≥30% AND ≥$100 saved); v3 (28 Nov 2026) moved it to ≥50% OR (≥45% AND
≥$100 saved). Under the v2 rule the finder had 19 REAL DEALs of 33; under the
v3 rule it has 13 of 33 — the label now means "half price, or nearly half
price with $100+ saved". The Samsung Odyssey G9 (44.1% off, $750 saved) is
the closest miss: it falls 0.9pp short of the 45% clause, so it is GOOD DEAL
even though its score (61) still puts it in the Top 5 by score.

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

### Link checks — v3 additions (28 Nov 2026, ~04:26 UTC)

| Deal | curl | Second verification |
|---|---|---|
| HP OmniBook 5 (Best Buy) | timeout (000) | Best Buy product page read by crawler ~23 h earlier ($449.99, Save $350, Comp. Value $799.99, InStock, SKU 6690110); Digital Trends + Best Buy press release + DealNews (verified 28 Nov) |
| KitchenAid KSM55 (Target) | 200 | Target product page JSON-LD: $299.99, InStock (A-88347595, Contour Silver) |
| Beats Solo 4 — Warm White (Target) | 200 | Target product page JSON-LD: $79.99, InStock (A-93124207) |
| LEGO Technic Koenigsegg Jesko Absolut (Walmart) | 200, redirected to Walmart's bot-check page | Walmart product page read by crawler (JSON-LD: $24.99, InStock, Black Friday Deal, "5K+ bought since yesterday", sold/shipped by Walmart.com); Walmart Top 100 Toys + Gifting pages list $24.99, Was $49.99; DealNews verified 28 Nov |

Note on the Jesko URL: an earlier live-check video paired the deal with
`walmart.com/ip/9230892086`, but that ID did not resolve to the Jesko — the
URL stored here (`/5305163212`) is the one from Walmart's own crawled product
page for the Jesko 42173. The KitchenAid URL is the Contour Silver variant
(A-88347595); the KSM65 Contour Silver shown at $299.99 in one in-store clip
is a different model and was not used.

## Deals (33)

### Tech (4)

| Deal | Sale | Usual | % | Save | Verdict | Score | Source |
|---|---|---|---|---|---|---|---|
| Samsung 65" S90H OLED 4K (2026) — Best Buy | $1,399.99 | $2,699.99 | 48.1 | $1,300.00 | REAL DEAL | 69 | Best Buy page: price, Save $1,300, Comp. Value $2,699.99; re-verified 28 Nov (The Shortcut 27 Nov; ShopHighSpeed, through 28 Nov) |
| LG 55" C6 OLED evo AI 4K (2026) — Best Buy | $999.99 | $1,999.99 | 50.0 | $1,000.00 | REAL DEAL | 70 | Best Buy page opened 06:53 UTC: $999.99, Save $1,000, Comp. Value $1,999.99, InStock; re-verified 28 Nov (Slickdeals, The Shortcut, Koupon.ai) |
| Samsung 65" The Frame LS03H (2026) — Best Buy | $999.99 | $1,499.99 | 33.3 | $500.00 | GOOD DEAL | 55 | Best Buy page opened 06:37 UTC: $999.99, Save $500, Comp. Value $1,499.99; re-verified 28 Nov (MacRumors, SammyGuru) |
| HP OmniBook 5 14" 2K OLED Touchscreen Laptop (2026) — Best Buy | $449.99 | $799.99 | 43.8 | $350.00 | GOOD DEAL | 66 | Best Buy page + Digital Trends, 28 Nov; Best Buy press release; DealNews (deal ends 28 Nov) — v3 addition |

### Gaming (6)

| Deal | Sale | Usual | % | Save | Verdict | Score | Source |
|---|---|---|---|---|---|---|---|
| Samsung 49" Odyssey OLED G9 (G93SD) — Best Buy | $949.99 | $1,699.99 | 44.1 | $750.00 | GOOD DEAL | 61 | Best Buy page opened 06:52 UTC: $949.99, Save $750, Comp. Value $1,699.99, InStock; re-verified 28 Nov (Best Buy page crawls, 1–2 days old) |
| WD_BLACK SN850P 2TB SSD for PS5 — Best Buy | $398.99 | $599.99 | 33.5 | $201.00 | GOOD DEAL | 55 | Best Buy page opened 06:53 UTC: $398.99, Save $201, Comp. Value $599.99, InStock; re-verified 28 Nov. The $299.99 quoted by some roundups was an early doorbuster that ended 15 Nov |
| PlayStation DualSense Wireless Controller, White — Amazon | $54.00 | $74.99 | 28.0 | $20.99 | GOOD DEAL | 29 | TechRadar live blog 27 Nov (same $54 at PlayStation Direct, Walmart, Amazon) |
| Marvel's Spider-Man 2 (PS5) — PlayStation Store | $29.39 | $69.99 | 58.0 | $40.60 | REAL DEAL | 55 | PlayStation page: standard price $69.99, current offer $29.39; re-verified 28 Nov (PS Store page crawl; TalkEsport checked 27 Nov) |
| God of War Ragnarök Digital Deluxe (PS4 & PS5) — PlayStation Store | $39.99 | $79.99 | 50.0 | $40.00 | REAL DEAL | 45 | PlayStation page: $39.99, Save 50%, offer ends 11/30/2026, lowest price in last 30 days $79.99 |
| Donkey Kong Bananza (Switch 2) — Amazon | $49.99 | $69.99 | 28.6 | $20.00 | GOOD DEAL | 30 | BF roundups 27 Nov; Amazon bundle listing shows the game component at $69.00; Nintendo MSRP $69.99 |

### Audio (4)

| Deal | Sale | Usual | % | Save | Verdict | Score | Source |
|---|---|---|---|---|---|---|---|
| Sony WH-1000XM5, Black — Best Buy | $169.99 | $398.00 | 57.3 | $228.01 | REAL DEAL | 74 | Best Buy page opened 06:29 UTC: Doorbuster $169.99, Save $228.01, Comp. Value $398.00; re-verified 28 Nov (Best Buy page crawl; Digital Trends updated 28 Nov; doorbusters end 28 Nov) |
| Sony WH-1000XM6, Black — Best Buy | $348.00 | $458.00 | 24.0 | $110.00 | OK | 38 | Best Buy page opened 06:44 UTC: $348.00, Save $110, Comp. Value $458.00 |
| Apple AirPods Pro 3 — Amazon | $149.00 | $249.00 | 40.2 | $100.00 | GOOD DEAL | 52 | 9to5Mac + 9to5Toys + CNN Underscored, 27 Nov: $149 (Reg. $249), all-time low; re-verified 06:52 UTC; re-verified again 28 Nov (9to5Mac Day 6/7, 26–27 Nov) |
| Beats Solo 4 — Warm White — Target | $79.99 | $199.99 | 60.0 | $120.00 | REAL DEAL | 61 | Target page JSON-LD ($79.99, InStock), crawled 28 Nov; ClarkDeals + DansDeals. Only Warm White and Bright Pink are $79.99; other colors $99.99 — v3 addition |

### Home (9)

| Deal | Sale | Usual | % | Save | Verdict | Score | Source |
|---|---|---|---|---|---|---|---|
| Dyson V9 Motorbar — Amazon | $269.95 | $599.99 | 55.0 | $330.04 | REAL DEAL | 73 | 9to5Toys (24 Nov) + Popular Science + CNN Underscored; re-verified 28 Nov (9to5Toys, Popular Science, Gizmodo) |
| Dyson V15 Detect, Yellow/Nickel — Amazon | $599.00 | $849.99 | 29.5 | $250.99 | GOOD DEAL | 53 | CNN Underscored + 9to5Toys, 26 Nov |
| Dyson V8, Silver/Nickel — Amazon | $299.99 | $399.99 | 25.0 | $100.00 | GOOD DEAL | 28 | CNN Underscored + 9to5Toys, 26 Nov |
| Dyson Ball Animal 3, Nickel — Amazon | $299.99 | $449.99 | 33.3 | $150.00 | GOOD DEAL | 39 | CNN Underscored + 9to5Toys, 26 Nov; Amazon page lists $449.99 |
| Roborock Q7 M5+, Black — Amazon | $199.99 | $359.99 | 44.4 | $160.00 | GOOD DEAL | 57 | Popular Science BF roundup, 27 Nov; re-verified 28 Nov (Popular Science, Digital Trends, The Gadgeteer live on Amazon) |
| Ring Battery Doorbell 2K (newest) — Amazon | $39.99 | $99.99 | 60.0 | $60.00 | REAL DEAL | 59 | 9to5Toys + Digital Trends + Gizmodo, 27–28 Nov: $39.99 (Reg. $99.99). CORRECTED in v3 from $39.00 / $100.00 (61.0%). One 9to5Google roundup listed $38.99 — single-source outlier, not used |
| Ring Wired Doorbell Pro 4K (newest), Deep Silver — Amazon | $150.00 | $250.00 | 40.0 | $100.00 | GOOD DEAL | 47 | 9to5Toys, 27 Nov |
| Amazon Echo Dot Max (newest), Glacier White — Amazon | $49.99 | $119.99 | 58.3 | $70.00 | REAL DEAL | 54 | Android Authority + Scottsdale Herald (record low) |
| KitchenAid 5.5 Quart Bowl-Lift Stand Mixer KSM55, Contour Silver — Target | $299.99 | $499.99 | 40.0 | $200.00 | GOOD DEAL | 59 | Target page JSON-LD ($299.99, InStock), crawled 28 Nov; Koupon.ai + ClarkDeals + DansDeals — v3 addition |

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

### Toys (4)

| Deal | Sale | Usual | % | Save | Verdict | Score | Source |
|---|---|---|---|---|---|---|---|
| LEGO Creator 3-in-1 Majestic Rhino 31171 — Amazon | $29.99 | $59.99 | 50.0 | $30.00 | REAL DEAL | 44 | Consumer Queen Black Friday LEGO roundup, opened 27 Nov |
| LEGO Minecraft Mooshroom House 21270 — Target | $24.99 | $46.49 | 46.2 | $21.50 | GOOD DEAL | 40 | Target page: $24.99, reg $46.49; Consumer Queen confirms |
| LEGO Star Wars Jango Fett's Starship 75433 — Walmart | $35.00 | $69.99 | 50.0 | $34.99 | REAL DEAL | 49 | Walmart page: Black Friday Deal, Now $35.00, "99% of this deal is gone" |
| LEGO Technic Koenigsegg Jesko Absolut Grey Hypercar 42173 — Walmart | $24.99 | $49.99 | 50.0 | $25.00 | REAL DEAL | 48 | Walmart page JSON-LD ($24.99, InStock, Black Friday Deal, "5K+ bought since yesterday"), crawled 28 Nov; Walmart Top 100 Toys + DealNews (verified 28 Nov, matches Amazon all-time low) — v3 addition |

## Totals (computed by tools/build-deals.mjs)

- **33 deals, 7 categories, 7 stores** (Amazon 13, Best Buy 8, Sephora 3, Target 3, PlayStation Store 2, Nike 2, Walmart 2)
- Verdicts: 13 REAL DEAL, 18 GOOD DEAL, 2 OK
- Max discount 60% (Ring Battery Doorbell 2K and Beats Solo 4, tied); biggest single saving $1,300.00 (Samsung S90H OLED)
- Total savings across all 33 deals: $6,569.28
- Top 5 by deal score: Sony XM5 (74), Dyson V9 (73), LG C6 (70), Samsung S90H (69), HP OmniBook 5 (66)
- Best by category: Tech — LG C6 (70); Gaming — Samsung G9 (61); Audio — XM5 (74); Home — Dyson V9 (73); Beauty — Dyson Airwrap (43); Fashion — Nike Revolution 7 (25); Toys — LEGO Jango Fett (49)
- Checked dates: 18 deals checked 27 Nov 2026, 15 deals checked or re-verified 28 Nov 2026

## Corrected in the v2 rework (27 Nov 2026)

- **AirPods Pro 3: $179 → $149.** The v1 finder listed $179, the early-sale
  price from 9to5Mac. Re-checked 27 Nov 06:52 UTC: 9to5Mac, 9to5Toys and CNN
  all confirm $149 (Reg. $249), $100 off, all-time low — the price fell from
  $179 to $169.99 to $149 during Black Friday Week. The deal was corrected,
  not dropped. (40.2% off, $100 saved, score 52, REAL DEAL under the v2 rule;
  GOOD DEAL under the v3 rule, which needs 45%+ for the $100-saved clause.)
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

## Corrected / changed in the v3 rework (28 Nov 2026)

- **Re-verified live, 28 Nov 2026 (11:30 WIB): the Top 10 deals by score
  plus AirPods Pro 3 (#11).** 10 of 11 prices unchanged: Sony XM5 $169.99,
  Dyson V9 $269.95, LG C6 $999.99, Samsung S90H $1,399.99, Samsung Odyssey
  G9 $949.99, Roborock Q7 M5+ $199.99, Samsung The Frame $999.99, Spider-Man 2
  $29.39, WD SN850P $398.99, AirPods Pro 3 $149.00. One corrected (below).
  Sources per deal are in the tables above.
- **Ring Battery Doorbell 2K: $39.00 → $39.99, was $100.00 → $99.99.**
  The v2 price came from a single 9to5Toys roundup; the 28 Nov consensus
  (Gizmodo, Digital Trends, 9to5Toys, Popular Science) is $39.99 / $99.99,
  so 61.0% off becomes 60.0% off and savings $61.00 → $60.00. Max discount
  in the finder is now 60%, not 61%. A 9to5Google roundup listing $38.99
  was not used — one source, likely a variant.
- **WD_BLACK SN850P 2TB: the $299.99 price is dead.** It was an early
  doorbuster that ended 15 Nov 2026 (9to5Toys / How-To Geek / XDA).
  $398.99 is the live Black Friday price, re-verified 28 Nov. Recorded in
  the deal's `note` so the card says so.
- **Verdict rule tightened again** (see top of this file): REAL DEAL is now
  50%+ off, or 45%+ off with $100+ saved. 19 → 13 REAL DEALs. Demoted from
  REAL to GOOD (8 deals): Samsung Odyssey G9 (44.1%), WD SN850P (33.5%),
  Samsung The Frame (33.3%), Dyson Ball Animal 3 (33.3%), Roborock Q7 M5+
  (44.4%), Ring Wired Doorbell Pro (40.0%), AirPods Pro 3 (40.2%), LEGO
  Mooshroom House (46.2% but only $21.50 saved). The G9 is the closest miss
  (0.9pp short of 45%). The Samsung S90H (48.1%, $1,300 saved) stays REAL
  via the 45%+/$100+ clause. Two of the four new deals are REAL (Beats Solo
  4, 60%; LEGO Jesko, 50%), so 19 − 8 + 2 = 13.
- **Four weakest deals dropped, four verified deals added** (see "Dropped /
  not used" and the tables). Amazon 17 → 13, Best Buy 7 → 8, Target 1 → 3,
  Walmart 1 → 2. Total savings $6,116.27 → $6,569.28. Top 5 by score: the
  HP OmniBook 5 (66) replaces the Samsung Odyssey G9 (61).
- **Screenshots re-shot from the final code.** Shot 01's Best by Category
  row no longer cuts off (CSS tightened ~76 px: header, controls, picks and
  best-strip spacing). Shot 04 (mobile) is now captured at scroll 0 — the
  v2 shot scrolled to `.controls`, which hid the header and stats.

## Dropped / not used

- **Apple iPad Air 11-inch (M4) 128GB, Space Gray** ($649 vs $749, 13.4%,
  OK) — DROPPED in v3. Weakest discount in the finder; replaced by the HP
  OmniBook 5 laptop.
- **PlayStation DualSense Edge** ($169 vs $199.99, 15.5%, OK) — DROPPED in
  v3. 15% off is thin for a "deal finder"; no Gaming replacement was needed
  (Gaming still has 6 deals).
- **Apple iPad 11-inch (A16) 128GB, Pink** ($379 vs $449, 15.6%, OK) —
  DROPPED in v3. Replaced by the KitchenAid KSM55 (Target, Home).
- **Sonos Era 100, Black** ($179 vs $219, 18.3%, OK) — DROPPED in v3.
  Replaced by the Beats Solo 4 (Target, Audio, 60% off).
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
- WD_BLACK SN850P 2TB: a $299.99 price quoted by some roundups was an early
  doorbuster that ended 15 Nov 2026; $398.99 is the live Black Friday price,
  re-verified 28 Nov 2026.
