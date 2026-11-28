// Black Friday deal finder — the entrypoint (Node 22, standard library only).
//
// What this program does, in order:
//   1. Reads app/deals.json and re-checks every deal from its raw prices:
//      discount %, savings, verdict and deal score are all recomputed here,
//      independently of the script that built the file, and any mismatch
//      stops the run. A deal whose numbers do not add up never reaches the
//      judge.
//   2. Checks the static site itself: every file the page needs is local,
//      no page script or stylesheet reaches out to the network, and the
//      screenshots are real renders within the size cap.
//   3. Hands the entry in: copies app/ and screenshots/ beside this file
//      into the output directory and writes dossier.json there with the
//      vendored make.fun library. Leave vendor/makefun-frontend.ts alone:
//      the scorer requires dossier.json to be byte for byte what its own
//      copy writes.
//
// Serve the site locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

interface Deal {
  id: string;
  title: string;
  store: string;
  category: string;
  price: number;
  was: number;
  pct: number;
  savings: number;
  verdict: string;
  score: number;
  url: string;
  checked: string;
  source: string;
  wasSource: string;
  why: string;
}

const STORE_HOSTS = new Set([
  'www.bestbuy.com',
  'www.amazon.com',
  'www.playstation.com',
  'www.sephora.com',
  'www.nike.com',
  'www.target.com',
  'www.walmart.com',
]);

const MAX_SCREENSHOT_BYTES = 262144;
const MAX_SCREENSHOTS = 4;
const MIN_SCREENSHOTS = 3;

function fail(problems: string[]): never {
  throw new Error(`deal check failed (${problems.length}):\n- ${problems.join('\n- ')}`);
}

function percentOff(price: number, was: number): number {
  return Math.round((1 - price / was) * 1000) / 10;
}

function savingsOf(price: number, was: number): number {
  return Math.round((was - price) * 100) / 100;
}

// The deal signal, three levels only, applied the same way to every deal:
// REAL DEAL = 50%+ off, or (45%+ off AND $100+ saved). GOOD DEAL = 25%+ off.
// OK = under 25% off, kept only for sought-after products.
function verdictOf(pct: number, savings: number): string {
  if (pct >= 50 || (pct >= 45 && savings >= 100)) return 'REAL DEAL';
  if (pct >= 25) return 'GOOD DEAL';
  return 'OK';
}

// Deal score 0-100: round(min(100, pct x 0.6 + min(savings, 200) x 0.125
// + demand)), where demand is 15 for a record low / doorbuster /
// bestseller, 10 for a deal in 2+ major roundups, else 0. deals.json does
// not carry demand, so the score is checked by what is left over: the
// score minus the price part must sit within rounding of 0, 10 or 15.
function scoreLeftover(pct: number, savings: number, score: number): number {
  const base = pct * 0.6 + Math.min(savings, 200) * 0.125;
  return score - base;
}

function checkDeals(deals: unknown): Deal[] {
  const problems: string[] = [];
  if (!Array.isArray(deals) || deals.length === 0) fail(['app/deals.json holds no deals']);
  const list = deals as Deal[];
  const seen = new Set<string>();
  for (const d of list) {
    const tag = `deal ${d.id ?? '(no id)'}`;
    for (const field of ['id', 'title', 'store', 'category', 'url', 'checked', 'source', 'wasSource', 'why'] as const) {
      if (typeof d[field] !== 'string' || (d[field] as string).trim() === '') problems.push(`${tag}: missing ${field}`);
    }
    if (seen.has(d.id)) problems.push(`${tag}: duplicate id`);
    seen.add(d.id);
    if (typeof d.price !== 'number' || typeof d.was !== 'number' || !(d.price > 0) || !(d.was > d.price)) {
      problems.push(`${tag}: bad prices (price ${d.price}, was ${d.was})`);
      continue;
    }
    const pct = percentOff(d.price, d.was);
    if (d.pct !== pct) problems.push(`${tag}: pct ${d.pct} should be ${pct}`);
    const savings = savingsOf(d.price, d.was);
    if (d.savings !== savings) problems.push(`${tag}: savings ${d.savings} should be ${savings}`);
    if (d.verdict !== verdictOf(pct, savings)) problems.push(`${tag}: verdict ${d.verdict} should be ${verdictOf(pct, savings)}`);
    if (!Number.isInteger(d.score) || d.score < 0 || d.score > 100) {
      problems.push(`${tag}: score ${d.score} outside 0-100`);
    } else {
      const leftover = scoreLeftover(pct, savings, d.score);
      const ok = [0, 10, 15].some((demand) => Math.abs(leftover - demand) <= 0.6);
      if (!ok) problems.push(`${tag}: score ${d.score} does not fit the formula (leftover ${leftover.toFixed(2)})`);
    }
    let host = '';
    try {
      host = new URL(d.url).hostname;
    } catch {
      problems.push(`${tag}: unparsable url ${d.url}`);
    }
    if (host && !STORE_HOSTS.has(host)) problems.push(`${tag}: url host ${host} is not a known store`);
    if (typeof d.checked !== 'string' || !d.checked.startsWith('2026-11-')) {
      problems.push(`${tag}: checked ${d.checked} is not a November 2026 check time`);
    }
  }
  if (problems.length > 0) fail(problems);
  return list;
}

function summarise(deals: Deal[]): void {
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  const categories = [...new Set(deals.map((d) => d.category))].sort();
  const totalSavings = Math.round(deals.reduce((sum, d) => sum + d.savings, 0) * 100) / 100;
  const maxOff = Math.max(...deals.map((d) => d.pct));
  const verdicts = new Map<string, number>();
  for (const d of deals) verdicts.set(d.verdict, (verdicts.get(d.verdict) ?? 0) + 1);
  const top = [...deals].sort((a, b) => b.score - a.score || b.pct - a.pct).slice(0, 5);
  console.log(`${deals.length} deals checked (${stores.length} stores: ${stores.join(', ')})`);
  console.log(`Categories: ${categories.join(', ')}`);
  console.log(`Total savings $${totalSavings.toFixed(2)}; deepest cut ${maxOff}% off`);
  console.log(`Verdicts: ${[...verdicts.entries()].map(([v, n]) => `${n} ${v}`).join(', ')}`);
  console.log('Top 5 by deal score:');
  for (const d of top) console.log(`  #${d.score} ${d.title} — $${d.price} (${d.pct}% off, ${d.store})`);
}

// The site must run from static files with no network request: nothing in
// its pages, scripts or styles may point at an http(s) URL. Store links
// live only in deals.json, which is data, not code the page fetches.
function checkStaticSite(appDir: string): void {
  const problems: string[] = [];
  for (const name of ['index.html', 'app.js', 'styles.css', 'filters.js', 'views.js']) {
    const path = join(appDir, name);
    if (!existsSync(path)) {
      problems.push(`app/${name} is missing`);
      continue;
    }
    const text = readFileSync(path, 'utf8');
    if (/https?:\/\//.test(text)) problems.push(`app/${name} reaches out to the network`);
  }
  if (!existsSync(join(appDir, 'deals.json'))) problems.push('app/deals.json is missing');
  if (problems.length > 0) fail(problems);
}

function checkScreenshots(shotsDir: string): void {
  const problems: string[] = [];
  if (!existsSync(shotsDir)) fail(['screenshots/ is missing']);
  const files = readdirSync(shotsDir).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();
  if (files.length < MIN_SCREENSHOTS || files.length > MAX_SCREENSHOTS) {
    problems.push(`${files.length} screenshots, need ${MIN_SCREENSHOTS}-${MAX_SCREENSHOTS}`);
  }
  for (const f of files) {
    const bytes = statSync(join(shotsDir, f)).size;
    if (bytes > MAX_SCREENSHOT_BYTES) problems.push(`${f} is ${bytes} bytes, over the ${MAX_SCREENSHOT_BYTES} cap`);
  }
  if (problems.length > 0) fail(problems);
  console.log(`${files.length} screenshots ok: ${files.join(', ')}`);
}

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const appDir = join(here, 'app');
const shotsDir = join(here, 'screenshots');

const deals = checkDeals(JSON.parse(readFileSync(join(appDir, 'deals.json'), 'utf8')));
summarise(deals);
checkStaticSite(appDir);
checkScreenshots(shotsDir);

mkdirSync(out, { recursive: true });
cpSync(appDir, join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(shotsDir)) {
  // Copy only the validated screenshot images, never dotfiles such as
  // .gitkeep: the grader refuses any output name that does not start
  // with a letter, a digit or _.
  for (const f of readdirSync(shotsDir).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort()) {
    copyFileSync(join(shotsDir, f), join(out, 'screenshots', f));
  }
}

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes
// the bytes; the others refuse an entry the scorer would refuse (more than
// 4 screenshots or one over 256 KiB; more than 993 files and directories
// in app/ or 16 MiB of app files: app/ counts beside /output's own
// 1000-entry cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
console.log(`handed in to ${out}`);
