// HTML for the list page and the per-deal page. Every value from the data
// is escaped before it goes into the page; store links are plain <a> links
// out to the store and never load anything into this site.

import { CHECKED_AT } from './deals.js';
import { dealScore, discountPct, saving, totals, verdictLabel } from './filters.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const usd0 = (n) => `$${Math.round(n).toLocaleString('en-US')}`;
const checkedLine = (iso) =>
  new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

function verdictBadge(deal) {
  return `<span class="verdict verdict-${escape(deal.verdict)}">${escape(verdictLabel(deal))} · score ${dealScore(deal)}</span>`;
}

function compareRows(deal) {
  if (!deal.alsoAt.length) return '';
  const rows = deal.alsoAt
    .map(
      (o) =>
        `<tr><td>${escape(o.store)}</td><td>${usd(o.price)}</td><td>${o.price <= deal.price ? 'cheapest here' : usd(o.price - deal.price) + ' more'}</td></tr>`,
    )
    .join('');
  return `<h2>Same product, other stores</h2>
<table class="compare"><thead><tr><th>Store</th><th>Price</th><th>vs this deal</th></tr></thead>
<tbody><tr class="here"><td>${escape(deal.store)} (this deal)</td><td>${usd(deal.price)}</td><td>—</td></tr>${rows}</tbody></table>
<p class="note">Other-store prices were read in the same roundups on 28 Nov 2026; check the store before buying, prices move fast on Black Friday.</p>`;
}

export function dealCard(deal) {
  return `<article class="card">
  <div class="card-top"><span class="cat">${escape(deal.category)}</span>${verdictBadge(deal)}</div>
  <h2><a href="#/deal/${encodeURIComponent(deal.id)}">${escape(deal.title)}</a></h2>
  <p class="blurb">${escape(deal.blurb)}</p>
  <p class="prices"><span class="now">${usd(deal.price)}</span> <s>${usd(deal.was)}</s> <span class="off">${discountPct(deal)}% off · save ${usd(saving(deal))}</span></p>
  <p class="meta">${escape(deal.store)} · checked ${checkedLine(deal.checked)}</p>
  <p class="actions"><a class="btn" href="${escape(deal.url)}" rel="noopener" target="_blank">Buy at ${escape(deal.store)} ↗</a>
  <a class="details" href="#/deal/${encodeURIComponent(deal.id)}">Details &amp; compare</a></p>
</article>`;
}

export function listPage(deals, state, categories, stores) {
  const t = totals(deals);
  const catButtons = ['All', ...categories]
    .map((c) => `<button type="button" data-cat="${escape(c)}" class="${state.category === c ? 'on' : ''}">${escape(c)}</button>`)
    .join('');
  const storeOptions = ['All', ...stores]
    .map((s) => `<option ${state.store === s ? 'selected' : ''}>${escape(s)}</option>`)
    .join('');
  const offOptions = [0, 10, 25, 40, 50]
    .map((n) => `<option value="${n}" ${state.minOff === n ? 'selected' : ''}>${n === 0 ? 'Any discount' : n + '% off or more'}</option>`)
    .join('');
  const sortOptions = Object.entries({
    score: 'Best deal first',
    discount: 'Biggest % off',
    saving: 'Biggest $ saving',
    priceAsc: 'Lowest price',
    priceDesc: 'Highest price',
  })
    .map(([k, label]) => `<option value="${k}" ${state.sort === k ? 'selected' : ''}>${label}</option>`)
    .join('');
  return `<section class="hero">
  <h1>Black Friday 2026, checked deal by deal</h1>
  <p>${t.count} verified deals · ${usd0(t.saved)} total savings · ${t.avgPct}% average discount. Every price was read at the store or in a deals roundup naming the store on 28 Nov 2026 — no copied roundups, no invented prices.</p>
</section>
<section class="controls" aria-label="Search and filter deals">
  <label class="search">Search <input type="search" id="q" value="${escape(state.query)}" placeholder="Try “AirPods”, “OLED”, “watch”…"></label>
  <div class="cats" role="group" aria-label="Category">${catButtons}</div>
  <div class="row">
    <label>Store <select id="store">${storeOptions}</select></label>
    <label>Discount <select id="minOff">${offOptions}</select></label>
    <label>Sort <select id="sort">${sortOptions}</select></label>
    <label class="check"><input type="checkbox" id="trueLow" ${state.onlyTrueLow ? 'checked' : ''}> True lows only</label>
  </div>
  <p class="count" id="count"></p>
</section>
<section class="grid" id="grid"></section>
<p class="foot-note">Prices change fast on Black Friday weekend. Each deal shows when its price was checked and where it was read — open the store link to confirm before you buy. Sale windows: Best Buy doorbusters end Sat Nov 28; Walmart and Target sales end Sun Nov 29; Amazon runs to Cyber Monday, Nov 30.</p>`;
}

export function dealPage(deal) {
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="cat">${escape(deal.category)}</span>${verdictBadge(deal)}</div>
  <h1>${escape(deal.title)}</h1>
  <p class="blurb big">${escape(deal.blurb)}</p>
  <p class="prices big"><span class="now">${usd(deal.price)}</span> <s>${usd(deal.was)}</s> <span class="off">${discountPct(deal)}% off · save ${usd(saving(deal))}</span></p>
  <dl>
    <dt>Store</dt><dd>${escape(deal.store)}</dd>
    <dt>Verdict</dt><dd><strong>${escape(verdictLabel(deal))}</strong> — ${escape(deal.verdictNote)}</dd>
    <dt>Price checked</dt><dd>${checkedLine(deal.checked)}</dd>
    <dt>Where the price was read</dt><dd>${escape(deal.source)}</dd>
    ${deal.condition ? `<dt>Condition</dt><dd>${escape(deal.condition)}</dd>` : ''}
    ${deal.code ? `<dt>Code</dt><dd><code>${escape(deal.code)}</code></dd>` : ''}
  </dl>
  <p><a class="btn big" href="${escape(deal.url)}" rel="noopener" target="_blank">Buy at ${escape(deal.store)} ↗</a></p>
  ${compareRows(deal)}
</article>`;
}

export function missingPage() {
  return `<h1>Deal not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}

export { CHECKED_AT };
