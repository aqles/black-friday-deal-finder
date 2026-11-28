// HTML for the deal finder: every value is escaped before it goes into the
// page, and every price shown comes from the deal's own stored numbers
// (computed by tools/build-deals.mjs), so the discount on screen always
// matches sale vs usual.
import { percentOff, savings, verdict, dealScore } from "./filters.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const pctText = (d) => {
  const p = percentOff(d);
  return Number.isInteger(p) ? String(p) : p.toFixed(1);
};

// The check date comes from the deal's own `checked` field (ISO), so a
// deal re-verified on 28 Nov says 28 Nov and a 27 Nov deal says 27 Nov.
const checkedDate = (d) => {
  const [y, m, day] = (d.checked || "").slice(0, 10).split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${day} ${months[m - 1]} ${y}`;
};

export function dealCard(d, featured = false) {
  const v = verdict(d);
  return `<li class="deal${featured ? " featured" : ""}">
    <div class="tags"><span class="tag">${escape(d.category)}</span><span class="verdict ${v.level}">${v.label}</span><span class="score">Deal score ${dealScore(d)}/100</span></div>
    <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
    <div class="store">at <b>${escape(d.store)}</b></div>
    <div class="prices">
      <span class="sale">${usd(d.price)}</span><span class="was">${usd(d.was)}</span><span class="off-badge">${pctText(d)}% off</span>
      <div class="save">You save ${usd(savings(d))}</div>
    </div>
    <div class="checked">Checked <b>${checkedDate(d)}</b> &middot; usual price: ${escape(d.wasSource || "store list price")}</div>
    <a class="store-link" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a>
  </li>`;
}

export function pickCard(d, rank) {
  return `<article class="pick">
    <div class="rank">#${rank} &middot; SCORE ${dealScore(d)}/100</div>
    <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.short || d.title)}</a></h3>
    <div class="prices"><span class="sale">${usd(d.price)}</span><span class="sub-price"><span class="was">${usd(d.was)}</span><span class="off">${pctText(d)}% off</span></span></div>
    <div class="store">at <b>${escape(d.store)}</b> &middot; save ${usd(savings(d))}</div>
    <p class="why">${escape(d.why)}</p>
  </article>`;
}

export function bestStripItem(entry) {
  const d = entry.deal;
  return `<a class="best" href="#/deal/${encodeURIComponent(d.id)}">
    <span class="best-cat">${escape(entry.category)}</span>
    <span class="best-title">${escape(d.short || d.title)}</span>
    <span class="best-price">${usd(d.price)} &middot; ${pctText(d)}% off &middot; score ${dealScore(d)}</span>
  </a>`;
}

export function dealDetail(d) {
  const v = verdict(d);
  return `<article class="detail">
    <p><a class="back" href="#/">&larr; All deals</a></p>
    <div class="tags"><span class="tag">${escape(d.category)}</span><span class="verdict ${v.level}">${v.label}</span><span class="score">Deal score ${dealScore(d)}/100</span></div>
    <h2>${escape(d.title)}</h2>
    <div class="prices">
      <span class="sale">${usd(d.price)}</span><span class="was">${usd(d.was)}</span><span class="off-badge">${pctText(d)}% off</span>
      <div class="save">You save ${usd(savings(d))} vs the usual price</div>
    </div>
    <dl>
      <dt>Store</dt><dd>${escape(d.store)}</dd>
      <dt>Category</dt><dd>${escape(d.category)}</dd>
      <dt>Verdict</dt><dd><b>${v.label}</b> &mdash; ${escape(d.why)}</dd>
      <dt>Deal score</dt><dd><b>${dealScore(d)}/100</b> &mdash; discount% &times; 0.6 + min(savings, $200) &times; 0.125 + demand bonus (0/10/15)</dd>
      <dt>Checked</dt><dd>${checkedDate(d)} (UTC)</dd>
      <dt>Usual price</dt><dd>${escape(d.wasSource || "Store list price")}</dd>
      <dt>Price read</dt><dd>${escape(d.source)}</dd>
      ${d.note ? `<dt>Note</dt><dd>${escape(d.note)}</dd>` : ""}
    </dl>
    <p><a class="store-link" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a></p>
    <p class="checked">Prices move fast on Black Friday &mdash; confirm the price on the store page before you buy.</p>
  </article>`;
}

export function missing() {
  return `<article class="detail"><h2>Not found</h2><p>There is no deal at this address.</p><p><a class="back" href="#/">&larr; See all deals</a></p></article>`;
}
