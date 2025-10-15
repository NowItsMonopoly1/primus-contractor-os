export type Metrics = { vol24h:number; pnl7d:number; alpha:number; consistency:number; velocity:number; efficiency:number; entropy:number; };
export const z = (x:number, mean:number=0, std:number=1)=> std ? (x-mean)/std : 0;

export function computeScore(m: Metrics){
  return (
    0.35 * z(m.vol24h) +
    0.25 * z(m.pnl7d) +
    0.15 * z(m.alpha) +
    0.10 * z(m.consistency) +
    0.07 * z(m.velocity) +
    0.05 * z(m.efficiency) +
    0.03 * (1 - m.entropy)
  );
}

export function heuristicConfidence(m: Metrics){
  // Penalize extreme entropy (spraying many tokens), reward consistency/efficiency
  let c = 0.5;
  c += 0.2 * Math.max(0, Math.min(1, m.consistency));
  c += 0.1 * Math.max(0, Math.min(1, m.efficiency));
  c -= 0.2 * Math.max(0, Math.min(1, m.entropy));
  return Math.max(0, Math.min(1, c));
}
