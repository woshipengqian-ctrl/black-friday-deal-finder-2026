// Filtering, scoring and sorting for Bargain Beacon.
// All pure functions over the deal list in deals.js, so the list page and
// the detail page share exactly one definition of "best deal".

import { VERDICTS } from './deals.js';

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saving(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

// One number for "how good is this deal": mostly the discount, lifted by
// the verdict tier (a record low beats the same percentage on a routine
// sale) and by the dollars actually saved, capped so a TV cannot swamp
// everything. Weights keep the spread wide: a 68%-off record low scores
// near 80, a small cut on a new laptop near 12.
export function dealScore(deal) {
  const pct = discountPct(deal);
  const tier = VERDICTS[deal.verdict].rank * 5;
  const dollars = Math.min(saving(deal), 300) / 30;
  return Math.min(100, Math.round(pct * 0.7 + tier + dollars));
}

export function verdictLabel(deal) {
  return VERDICTS[deal.verdict].label;
}

export const SORTS = {
  score: { label: 'Best deal first', fn: (a, b) => dealScore(b) - dealScore(a) },
  discount: { label: 'Biggest % off', fn: (a, b) => discountPct(b) - discountPct(a) },
  saving: { label: 'Biggest $ saving', fn: (a, b) => saving(b) - saving(a) },
  priceAsc: { label: 'Lowest price', fn: (a, b) => a.price - b.price },
  priceDesc: { label: 'Highest price', fn: (a, b) => b.price - a.price },
};

export function applyFilters(all, state) {
  const q = state.query.trim().toLowerCase();
  const out = all.filter((d) => {
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (discountPct(d) < state.minOff) return false;
    if (state.onlyTrueLow && d.verdict !== 'true-low') return false;
    if (q && !`${d.title} ${d.store} ${d.category} ${d.blurb}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const sort = SORTS[state.sort] ?? SORTS.score;
  return [...out].sort(sort.fn);
}

export function totals(all) {
  const saved = all.reduce((sum, d) => sum + saving(d), 0);
  const avgPct = Math.round(all.reduce((sum, d) => sum + discountPct(d), 0) / all.length);
  return { count: all.length, saved: Math.round(saved * 100) / 100, avgPct };
}
