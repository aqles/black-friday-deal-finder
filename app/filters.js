// Pure deal logic: verdicts, filtering and sorting. No DOM here, so the
// rules are easy to test and easy for a reader to audit.
//
// The numbers in deals.json (pct, savings, verdict, score) were computed by
// tools/build-deals.mjs from the verified sale / usual prices. When a deal
// already carries them, use them — so the screen can never disagree with the
// script. The computed fallbacks exist only for hand-written test data.
export function percentOff(d) {
  if (typeof d.pct === "number") return d.pct;
  return Math.round((1 - d.price / d.was) * 1000) / 10;
}

export function savings(d) {
  if (typeof d.savings === "number") return d.savings;
  return Math.round((d.was - d.price) * 100) / 100;
}

// Deal signal, three levels only, applied the same way to every deal:
// REAL DEAL = 50%+ off, or (45%+ off AND $100+ saved). GOOD DEAL = 25-49% off.
// OK = under 25% off (kept only for sought-after products).
export function verdict(d) {
  if (typeof d.verdict === "string") {
    const level = d.verdict === "REAL DEAL" ? "real" : d.verdict === "GOOD DEAL" ? "good" : "ok";
    return { level, label: d.verdict };
  }
  const pct = percentOff(d);
  if (pct >= 50 || (pct >= 45 && savings(d) >= 100)) return { level: "real", label: "REAL DEAL" };
  if (pct >= 25) return { level: "good", label: "GOOD DEAL" };
  return { level: "ok", label: "OK" };
}

// Deal score 0-100, from the same formula in tools/build-deals.mjs:
//   score = round(min(100, pct x 0.6 + min(savings, 200) x 0.125 + demand))
// demand = 15 record low / doorbuster / bestseller, 10 in 2+ roundups, else 0.
export function dealScore(d) {
  if (typeof d.score === "number") return d.score;
  return 0;
}

export function categories(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function stores(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

// state: { q, category, store, minOff, sort }
export function applyFilters(deals, state) {
  const q = (state.q || "").trim().toLowerCase();
  let out = deals.filter((d) => {
    if (state.category && state.category !== "All" && d.category !== state.category) return false;
    if (state.store && state.store !== "All" && d.store !== state.store) return false;
    if (state.minOff && percentOff(d) < Number(state.minOff)) return false;
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const by = state.sort || "discount";
  if (by === "discount") out = [...out].sort((a, b) => percentOff(b) - percentOff(a) || savings(b) - savings(a));
  else if (by === "savings") out = [...out].sort((a, b) => savings(b) - savings(a) || percentOff(b) - percentOff(a));
  else if (by === "price") out = [...out].sort((a, b) => a.price - b.price || percentOff(b) - percentOff(a));
  return out;
}

// Top picks = the highest deal scores, not just the biggest percentages:
// a $1,300 saving on a TV can be worth more than 60% off a $39.99 doorbell.
export function topPicks(deals, n = 5) {
  return [...deals].sort((a, b) => dealScore(b) - dealScore(a) || percentOff(b) - percentOff(a)).slice(0, n);
}

// One best deal per category, again by deal score.
export function bestByCategory(deals) {
  return categories(deals).map((c) => {
    const inCat = deals.filter((d) => d.category === c);
    return { category: c, deal: [...inCat].sort((a, b) => dealScore(b) - dealScore(a))[0] };
  });
}

export function boardStats(deals) {
  const totalSavings = deals.reduce((s, d) => s + savings(d), 0);
  const maxOff = deals.length ? Math.max(...deals.map(percentOff)) : 0;
  const realCount = deals.filter((d) => verdict(d).level === "real").length;
  return { count: deals.length, totalSavings: Math.round(totalSavings), maxOff, realCount };
}
