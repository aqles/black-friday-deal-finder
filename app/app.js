// Deal Finder app shell: reads the hash for state, renders the list or one
// deal, and wires search, category chips, store, discount and sort controls.
// State lives in the hash, so a filtered view is a link anyone can open:
//   #/?q=sony&cat=Audio&min=40&sort=discount   #/deal/<id>
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.
import deals from "./deals.json" with { type: "json" };
import { applyFilters, bestByCategory, boardStats, categories, stores, topPicks } from "./filters.js";
import { bestStripItem, dealCard, dealDetail, missing, pickCard } from "./views.js";

const app = document.getElementById("app");
const statsEl = document.getElementById("stats");

function readState() {
  const hash = location.hash.replace(/^#\/?/, "");
  const params = new URLSearchParams(hash.startsWith("?") ? hash.slice(1) : "");
  return {
    q: params.get("q") || "",
    category: params.get("cat") || "All",
    store: params.get("store") || "All",
    minOff: params.get("min") || "",
    sort: params.get("sort") || "discount",
  };
}

function writeState(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.category && state.category !== "All") params.set("cat", state.category);
  if (state.store && state.store !== "All") params.set("store", state.store);
  if (state.minOff) params.set("min", state.minOff);
  if (state.sort && state.sort !== "discount") params.set("sort", state.sort);
  const next = `#/${params.toString() ? "?" + params.toString() : ""}`;
  if (location.hash !== next) history.replaceState(null, "", next);
}

function renderStats() {
  const s = boardStats(deals);
  statsEl.innerHTML =
    `<span class="stat"><b>${s.count}</b> deals checked</span>` +
    `<span class="stat">up to <b>${s.maxOff}% off</b></span>` +
    `<span class="stat"><b>$${s.totalSavings.toLocaleString("en-US")}</b> total savings</span>` +
    `<span class="stat"><b>${s.realCount}</b> REAL DEALs</span>` +
    `<span class="stat">checked <b>${checkedRange()}</b></span>`;
}

// The check window, derived from the deals' own `checked` dates —
// "27–28 Nov 2026" when checks span both days, one date otherwise.
function checkedRange() {
  const days = [...new Set(deals.map((d) => (d.checked || "").slice(0, 10)))].sort();
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const parse = (iso) => { const [y, m, day] = iso.split("-").map(Number); return { y, m, day }; };
  const a = parse(days[0]);
  const b = parse(days[days.length - 1]);
  if (days.length === 1) return `${a.day} ${months[a.m - 1]} ${a.y}`;
  if (a.y === b.y && a.m === b.m) return `${a.day}–${b.day} ${months[a.m - 1]} ${a.y}`;
  return `${a.day} ${months[a.m - 1]} ${a.y} – ${b.day} ${months[b.m - 1]} ${b.y}`;
}

function controlsHtml(state) {
  const cats = ["All", ...categories(deals)];
  const storeOpts = ["All", ...stores(deals)];
  const sortLabel = { discount: "Biggest discount", savings: "Biggest savings", price: "Lowest price" };
  return `<section class="controls" aria-label="Search and filter deals">
    <div class="row">
      <label class="search"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="5" stroke="#a9a7b3" stroke-width="1.8"/><line x1="11" y1="11" x2="15" y2="15" stroke="#a9a7b3" stroke-width="1.8" stroke-linecap="round"/></svg>
        <input id="q" type="search" placeholder="Search deals, stores, brands&hellip;" value="${state.q.replace(/"/g, "&quot;")}" autocomplete="off">
      </label>
      <label>Store
        <select id="store">${storeOpts.map((s) => `<option${s === state.store ? " selected" : ""}>${s}</option>`).join("")}</select>
      </label>
      <label>Min. discount
        <select id="minOff">
          <option value="">Any</option>
          ${[20, 30, 40, 50].map((n) => `<option value="${n}"${state.minOff === String(n) ? " selected" : ""}>${n}%+ off</option>`).join("")}
        </select>
      </label>
      <label>Sort by
        <select id="sort">${Object.entries(sortLabel).map(([v, l]) => `<option value="${v}"${state.sort === v ? " selected" : ""}>${l}</option>`).join("")}</select>
      </label>
      <button class="btn" id="clear" type="button">Clear filters</button>
    </div>
    <div class="chips" role="group" aria-label="Category">
      ${cats.map((c) => `<button class="chip" type="button" data-cat="${c}" aria-pressed="${c === state.category}">${c}</button>`).join("")}
    </div>
  </section>`;
}

function renderList(state) {
  const shown = applyFilters(deals, state);
  const isDefault = !state.q && state.category === "All" && state.store === "All" && !state.minOff;
  const picks = isDefault ? topPicks(deals, 5) : [];
  const best = isDefault ? bestByCategory(deals) : [];
  app.innerHTML =
    controlsHtml(state) +
    (picks.length
      ? `<section class="top-picks"><h2>Top 5 deals worth your money</h2><div class="pick-row">${picks.map((d, i) => pickCard(d, i + 1)).join("")}</div></section>`
      : "") +
    (best.length
      ? `<section class="best-strip"><h2>Best by category</h2><div class="best-row">${best.map((entry) => bestStripItem(entry)).join("")}</div></section>`
      : "") +
    `<h2 class="grid-title">All deals</h2>` +
    `<p class="result-line">Showing <b>${shown.length}</b> of <b>${deals.length}</b> deals` +
    (state.q ? ` matching &ldquo;${state.q.replace(/</g, "&lt;")}&rdquo;` : "") +
    (state.category !== "All" ? ` in ${state.category}` : "") +
    (state.minOff ? ` at ${state.minOff}%+ off` : "") +
    ` &middot; sorted by ${{ discount: "biggest discount", savings: "biggest savings", price: "lowest price" }[state.sort]}</p>` +
    (shown.length
      ? `<ul class="deals">${shown.map((d, i) => dealCard(d, isDefault && i === 0)).join("")}</ul>`
      : `<p class="empty">No deal matches those filters. Try clearing a filter.</p>`);
  wireControls(state);
}

function wireControls(state) {
  const q = document.getElementById("q");
  let timer = null;
  q.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      state.q = q.value;
      writeState(state);
      renderList(state);
      const next = document.getElementById("q");
      next.focus();
      next.setSelectionRange(next.value.length, next.value.length);
    }, 200);
  });
  document.getElementById("store").addEventListener("change", (e) => {
    state.store = e.target.value;
    writeState(state);
    renderList(state);
  });
  document.getElementById("minOff").addEventListener("change", (e) => {
    state.minOff = e.target.value;
    writeState(state);
    renderList(state);
  });
  document.getElementById("sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    writeState(state);
    renderList(state);
  });
  document.getElementById("clear").addEventListener("click", () => {
    Object.assign(state, { q: "", category: "All", store: "All", minOff: "", sort: "discount" });
    writeState(state);
    renderList(state);
  });
  app.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.cat;
      writeState(state);
      renderList(state);
    });
  });
}

function render() {
  window.__shotReady = false;
  renderStats();
  const dealMatch = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (dealMatch) {
    const found = deals.find((d) => d.id === decodeURIComponent(dealMatch[1]));
    document.title = `${found ? found.title : "Not found"} | Black Friday Deal Finder 2026`;
    app.innerHTML = found ? dealDetail(found) : missing();
  } else {
    document.title = "Black Friday Deal Finder 2026 — Real deals, checked 27–28 Nov 2026";
    renderList(readState());
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
