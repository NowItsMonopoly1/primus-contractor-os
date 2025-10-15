export function walletNarrative(wallets: any[]): string {
  const top = wallets.slice(0,3);
  const vol = wallets.reduce((a,w)=>a+(w.vol24h||0),0);
  const pnl = wallets.reduce((a,w)=>a+(w.pnl7d||0),0);
  const alpha = wallets.length ? wallets.reduce((a,w)=>a+(w.alpha||0),0)/wallets.length : 0;
  const fmt = (n:number)=> new Intl.NumberFormat('en',{notation:'compact'}).format(n);
  return [
    `AI shortlist highlights ${top.length} institutional wallets; avg alpha ${alpha.toFixed(2)}.`,
    `Aggregate 24h flow $${fmt(vol)}; 7d PnL $${fmt(pnl)}.`,
    `Rationale: normalized volume + realized PnL + consistency + execution velocity; de-emphasize noisy entropy.`,
    `Action: add to watchlist; monitor rotations & LP deltas; export via API.`,
  ].join(' ');
}
