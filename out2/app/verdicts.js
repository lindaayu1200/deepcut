export const VERDICT_ORDER = ['NEW LOW', 'STRONG', 'ROUTINE', 'WATCH'];

export function verdictRank(verdict) {
  const rank = VERDICT_ORDER.indexOf(verdict);
  return rank === -1 ? VERDICT_ORDER.length : rank;
}

export function discountPct(deal) {
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function savedUsd(deal) {
  return deal.usual - deal.sale;
}

export function badgeClass(verdict) {
  return `badge-${String(verdict).toLowerCase().replaceAll(' ', '-')}`;
}

export function verdictCounts(deals) {
  return deals.reduce((counts, deal) => {
    if (Object.hasOwn(counts, deal.verdict)) counts[deal.verdict] += 1;
    return counts;
  }, { ALL: deals.length, 'NEW LOW': 0, STRONG: 0, ROUTINE: 0, WATCH: 0 });
}
