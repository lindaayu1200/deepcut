import { discountPct, verdictRank } from './verdicts.js';

export const defaultState = { q: '', category: 'All', store: 'All', minOff: 0, verdict: 'All', sort: 'pct' };

export function resetState() {
  return { ...defaultState };
}

export function applyFilters(deals, state) {
  const q = state.q.trim().toLowerCase();
  const filtered = deals.filter((deal) => {
    const searchable = `${deal.product} ${deal.store} ${deal.category}`.toLowerCase();
    return (!q || searchable.includes(q))
      && (state.category === 'All' || deal.category === state.category)
      && (state.store === 'All' || deal.store === state.store)
      && discountPct(deal) >= Number(state.minOff || 0)
      && (state.verdict === 'All' || deal.verdict === state.verdict);
  });

  return filtered.sort((a, b) => {
    if (state.sort === 'usd') return (b.usual - b.sale) - (a.usual - a.sale);
    if (state.sort === 'low') return a.sale - b.sale;
    if (state.sort === 'verdict') return verdictRank(a.verdict) - verdictRank(b.verdict) || discountPct(b) - discountPct(a);
    return discountPct(b) - discountPct(a);
  });
}

export function populateOptions(deals) {
  return {
    categories: ['All', ...new Set(deals.map((deal) => deal.category))],
    stores: ['All', ...new Set(deals.map((deal) => deal.store))],
  };
}
