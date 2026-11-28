import { discountPct, savedUsd } from './verdicts.js';

export function computeTally(deals) {
  const categories = new Map();
  let biggestCut = 0;
  let totalSaved = 0;
  for (const deal of deals) {
    const cut = discountPct(deal);
    biggestCut = Math.max(biggestCut, cut);
    totalSaved += savedUsd(deal);
    const item = categories.get(deal.category) ?? { category: deal.category, count: 0, saved: 0 };
    item.count += 1;
    item.saved += savedUsd(deal);
    categories.set(deal.category, item);
  }
  return {
    count: deals.length,
    stores: new Set(deals.map((deal) => deal.store)).size,
    biggestCut,
    totalSaved,
    newLows: deals.filter((deal) => deal.verdict === 'NEW LOW').length,
    perCategory: [...categories.values()],
  };
}

export function renderTally(element, tally) {
  const values = [
    tally.count,
    tally.stores,
    `${tally.biggestCut}%`,
    `$${tally.totalSaved.toFixed(0)}`,
    tally.newLows,
  ];
  const labels = ['DEALS', 'STORES', 'BIGGEST CUT', 'TOTAL SAVINGS', 'NEW LOWS'];
  element.replaceChildren(...values.map((value, index) => {
    const cell = document.createElement('div');
    cell.className = 'tally-cell';
    cell.innerHTML = `<span class="tally-value">${value}</span><span class="tally-label">${labels[index]}</span>`;
    return cell;
  }));
}
