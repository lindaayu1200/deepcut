import { badgeClass, discountPct, savedUsd } from './verdicts.js';

const money = (value) => `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function renderCard(deal, allDeals = []) {
  const card = document.createElement('article');
  card.className = 'deal-card';
  const otherStores = new Set(allDeals.filter((item) => item.product === deal.product && item.category === deal.category).map((item) => item.store));
  card.innerHTML = `
    <div class="deal-top"><span class="category">${deal.category}</span><span class="verdict-badge ${badgeClass(deal.verdict)}">${deal.verdict} · ${discountPct(deal)}% off</span></div>
    <div><span class="store">${deal.store}</span><h3>${deal.product}</h3></div>
    <div class="price-line"><span class="sale-price">${money(deal.sale)}</span><span class="usual-price">${money(deal.usual)}</span><span class="cut">-${discountPct(deal)}%</span></div>
    <div class="deal-bottom"><span class="meta">${savedUsd(deal).toLocaleString('en-US', { style: 'currency', currency: 'USD' })} saved</span>${otherStores.size > 1 ? `<button class="compare-chip" data-compare="${deal.id}" type="button">${otherStores.size} stores</button>` : ''}</div>
    <p class="source">${deal.evidence}<br>Source: ${deal.source} · Checked: ${deal.checked}</p>
    <a class="deal-link" href="${deal.url}" target="_blank" rel="noopener" aria-label="Open receipt for ${deal.product} at ${deal.store}">Receipt →</a>`;
  return card;
}

export function renderList(element, deals, allDeals = deals) {
  element.replaceChildren(...deals.map((deal) => renderCard(deal, allDeals)));
}
