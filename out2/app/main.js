import { DEALS } from './data.js';
import { applyFilters, populateOptions, resetState } from './filters.js';
import { renderList } from './render-list.js';
import { toggleCompare } from './render-detail.js';
import { discountPct, verdictCounts, verdictRank } from './verdicts.js';
import { computeTally, renderTally } from './tally.js';

const byId = (id) => document.getElementById(id);

function init() {
  const state = resetState();
  const tally = byId('tally');
  const deals = byId('deals');
  const featured = byId('featured');
  const verdicts = byId('verdicts');
  const count = byId('result-count');
  const options = populateOptions(DEALS);
  const category = byId('category');
  const store = byId('store');
  category.append(...options.categories.slice(1).map((value) => new Option(value, value)));
  store.append(...options.stores.slice(1).map((value) => new Option(value, value)));

  renderTally(tally, computeTally(DEALS));
  const counts = verdictCounts(DEALS);
  verdicts.innerHTML = ['All', 'NEW LOW', 'STRONG', 'ROUTINE', 'WATCH'].map((verdict) => `<button class="verdict-chip${verdict === 'All' ? ' active' : ''}" data-verdict="${verdict}" type="button">${verdict} <small>${counts[verdict === 'All' ? 'ALL' : verdict]}</small></button>`).join('');

  const renderFeatured = () => {
    const best = [...new Map(DEALS.map((deal) => [deal.category, DEALS.filter((item) => item.category === deal.category).sort((a, b) => verdictRank(a.verdict) - verdictRank(b.verdict) || discountPct(b) - discountPct(a))[0]])).values()];
    featured.replaceChildren(...best.map((deal) => {
      const item = document.createElement('article');
      item.className = 'featured-card';
      item.innerHTML = `<span class="category">${deal.category}</span><h3>${deal.product}</h3><div class="price-line"><span class="sale-price">$${deal.sale.toFixed(2)}</span><span class="cut">-${discountPct(deal)}%</span></div>`;
      return item;
    }));
  };
  renderFeatured();

  const render = () => {
    const visible = applyFilters(DEALS, state);
    renderList(deals, visible, DEALS);
    count.textContent = `Showing ${visible.length} of ${DEALS.length} deals`;
    byId('empty-state').hidden = visible.length !== 0;
  };
  const controls = [['search', 'q'], ['category', 'category'], ['store', 'store'], ['min-discount', 'minOff'], ['sort', 'sort']];
  let searchTimer;
  controls.forEach(([id, key]) => byId(id).addEventListener(id === 'search' ? 'input' : 'change', (event) => {
    state[key] = id === 'min-discount' ? Number(event.target.value) : event.target.value;
    if (id === 'search') {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(render, 120);
    } else render();
  }));
  verdicts.addEventListener('click', (event) => { const chip = event.target.closest('[data-verdict]'); if (!chip) return; state.verdict = chip.dataset.verdict; verdicts.querySelectorAll('.verdict-chip').forEach((item) => item.classList.toggle('active', item === chip)); render(); });
  byId('reset').addEventListener('click', () => { Object.assign(state, resetState()); byId('search').value = ''; category.value = ''; store.value = ''; byId('min-discount').value = '0'; byId('sort').value = 'pct'; verdicts.querySelector('[data-verdict="All"]').click(); render(); });
  deals.addEventListener('click', (event) => { const button = event.target.closest('[data-compare]'); if (button) toggleCompare(button.dataset.compare, DEALS); });
  render();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
}
