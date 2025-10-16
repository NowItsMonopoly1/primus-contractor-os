// src/lib/curation.ts
export type WalletRow = {
  wallet: string;
  label?: string;
  vol24h: number;
  pnl7d: number;
  alpha: number;
  consistency: number; // 0..1
  velocity: number;    // 0..1
  efficiency: number;  // 0..1
  entropy: number;     // 0..1
  score?: number;
  conf?: number;
  // optional enrichment
  topTokens?: string[];   // ["SOL","WIF",...]
  venueMix?: string[];    // ["JUP","PH","RAY"]
};

export function heuristicsConfidence(m: WalletRow){
  let c = 0.5;
  c += 0.2 * clamp01(m.consistency);
  c += 0.1 * clamp01(m.efficiency);
  c -= 0.2 * clamp01(m.entropy);
  return clamp01(c);
}

export function computeScore(m: WalletRow){
  // transparent, monotonic. tune weights in docs/PRIMUS_SCORING.md if needed
  const s =
    0.35 * zCap(m.vol24h, 10_000_000) +
    0.25 * zCap(Math.max(0, m.pnl7d), 250_000) +
    0.15 * m.alpha +
    0.10 * m.consistency +
    0.10 * m.velocity +
    0.05 * m.efficiency;
  return Number(s.toFixed(4));
}

// Ensure token/venue diversification so the top 50 aren't all the same trade
export function diversify(rows: WalletRow[], limit = 50){
  const seenToken = new Map<string, number>();
  const seenVenue = new Map<string, number>();
  const out: WalletRow[] = [];
  for (const r of rows){
    const tokens = r.topTokens ?? [];
    const venues = r.venueMix ?? [];
    const tokenPenalty = tokens.reduce((p,t)=> p + (seenToken.get(t)||0), 0);
    const venuePenalty = venues.reduce((p,v)=> p + (seenVenue.get(v)||0), 0);
    const penalty = 0.02 * tokenPenalty + 0.02 * venuePenalty;
    r.score = (r.score ?? 0) - penalty;

    // accept and update frequency
    out.push(r);
    for (const t of tokens) seenToken.set(t, (seenToken.get(t)||0)+1);
    for (const v of venues) seenVenue.set(v, (seenVenue.get(v)||0)+1);
    if (out.length >= limit) break;
  }
  // resort after penalties
  return out.sort((a,b)=> (b.score!)-(a.score!));
}

export function curate(rows: WalletRow[], {
  minVol = 5_000_000,
  minConf = 0.70,
  maxEntropy = 0.70,
  topK = 100,
}: {minVol?:number; minConf?:number; maxEntropy?:number; topK?:number} = {}){

  const filtered = rows
    .map(r => ({ ...r, conf: heuristicsConfidence(r) }))
    .filter(r => r.vol24h >= minVol && (r.conf ?? 0) >= minConf && r.entropy <= maxEntropy);

  const scored = filtered
    .map(r => ({ ...r, score: computeScore(r) }))
    .sort((a,b)=> (b.score!)-(a.score!));

  // light diversification
  return diversify(scored, Math.min(topK, scored.length));
}

// helpers
function clamp01(x:number){ return Math.max(0, Math.min(1, x)); }
function zCap(x:number, cap:number){ return Math.min(x/cap, 1); }
