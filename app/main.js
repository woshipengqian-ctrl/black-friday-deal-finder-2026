// Bargain Beacon router and controls. Hash routes:
//   #/            the deal list, with search and filters
//   #/deal/<id>   one deal, with its verdict and store comparison
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { CATEGORIES, STORES, deals } from './deals.js';
import { applyFilters, discountPct } from './filters.js';
import { dealCard, dealPage, listPage, missingPage } from './views.js';

const app = document.getElementById('app');
const state = { query: '', category: 'All', store: 'All', minOff: 0, sort: 'score', onlyTrueLow: false };

function renderGrid() {
  const grid = document.getElementById('grid');
  const count = document.getElementById('count');
  if (!grid) return;
  const shown = applyFilters(deals, state);
  grid.innerHTML = shown.length ? shown.map(dealCard).join('') : '<p class="empty">No deal matches. Loosen a filter or clear the search.</p>';
  count.textContent = `Showing ${shown.length} of ${deals.length} deals — sorted by ${document.getElementById('sort').selectedOptions[0].textContent.toLowerCase()}.`;
}

function wireListControls() {
  const q = document.getElementById('q');
  q.addEventListener('input', () => {
    state.query = q.value;
    renderGrid();
  });
  document.querySelectorAll('.cats button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.cat;
      document.querySelectorAll('.cats button').forEach((b) => b.classList.toggle('on', b === btn));
      renderGrid();
    });
  });
  document.getElementById('store').addEventListener('change', (e) => {
    state.store = e.target.value;
    renderGrid();
  });
  document.getElementById('minOff').addEventListener('change', (e) => {
    state.minOff = Number(e.target.value);
    renderGrid();
  });
  document.getElementById('sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderGrid();
  });
  document.getElementById('trueLow').addEventListener('change', (e) => {
    state.onlyTrueLow = e.target.checked;
    renderGrid();
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Deal not found'} | Bargain Beacon`;
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    document.title = 'Bargain Beacon — Black Friday 2026 deals, checked';
    app.innerHTML = listPage(deals, state, CATEGORIES, STORES);
    wireListControls();
    renderGrid();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();

// Keep the discount math honest in the console for anyone checking.
console.info(`Bargain Beacon: ${deals.length} deals, best ${discountPct(deals[0])}% off.`);
