const money = (value) => `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function buildCompare(deal, allDeals) {
  const matches = allDeals.filter((item) => item.product === deal.product);
  const strip = document.createElement('div');
  strip.className = 'compare-content';
  strip.innerHTML = `<div><span class="section-kicker">STORE CHECK</span><strong>${deal.product}</strong></div><div class="compare-prices">${matches.map((item) => `<span class="compare-price${item.sale === Math.min(...matches.map((entry) => entry.sale)) ? ' best' : ''}"><small>${item.store}</small>${money(item.sale)}${item.sale === Math.min(...matches.map((entry) => entry.sale)) ? '<b>BEST</b>' : ''}</span>`).join('')}</div>`;
  return strip;
}

export function toggleCompare(id, allDeals) {
  const container = document.querySelector('#compare-strip');
  const deal = allDeals.find((item) => item.id === id);
  if (!container || !deal) return;
  container.replaceChildren(buildCompare(deal, allDeals));
  container.hidden = false;
}
