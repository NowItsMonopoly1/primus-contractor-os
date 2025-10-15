import { NextResponse } from 'next/server';
import { kvSet } from '@/src/lib/kv';
import { computeScore } from '@/src/lib/score';

/** Replace with ClickHouse pull; this just recomputes SAMPLE with jitter to simulate change */
const SAMPLE = [
  { addr:'4x…A1', label:'Smart LP #12', vol24h:18400000, pnl7d:312500, alpha:1.12, consistency:0.63, velocity:0.82, efficiency:0.71, entropy:0.22 },
  { addr:'7k…TT', label:'Basis Trader',   vol24h:22100000, pnl7d:401900, alpha:1.24, consistency:0.58, velocity:0.54, efficiency:0.66, entropy:0.31 },
  { addr:'2s…ZZ', label:'Fund MM',        vol24h:35400000, pnl7d:583200, alpha:1.31, consistency:0.67, velocity:0.49, efficiency:0.78, entropy:0.19 }
];

export const dynamic = 'force-dynamic';
export async function GET(req: Request){
  const auth = new Headers(req.headers).get('authorization') || '';
  if (!process.env.PRIMUS_INTERNAL_TOKEN || auth !== `Bearer ${process.env.PRIMUS_INTERNAL_TOKEN}`) {
    return new NextResponse('Unauthorized', { status: 401 });
  }
  const ranked = SAMPLE.map(r => ({ ...r, score: computeScore(r) }))
                       .sort((a,b)=> b.score - a.score);
  const payload = { asOf:new Date().toISOString(), method:'Primus Score v1', wallets: ranked };
  await kvSet('wallet_rankings:latest', payload, 60);
  return NextResponse.json({ ok:true, count: ranked.length });
}
