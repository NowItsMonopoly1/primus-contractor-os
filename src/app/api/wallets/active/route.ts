import { NextResponse } from 'next/server';
import { kvGet, kvSet } from '@/src/lib/kv';
import { curate } from '@/src/lib/curation';

export const revalidate = 0;

/** Fallback SAMPLE data when ClickHouse is not configured */
const SAMPLE = [
  { wallet:'4x…A1', label:'Smart LP #12', vol24h:18400000, pnl7d:312500, alpha:1.12, consistency:0.63, velocity:0.82, efficiency:0.71, entropy:0.22, topTokens:['SOL','JUP'], venueMix:['JUP','PH'] },
  { wallet:'9p…QX', label:'Meme Hunter #7', vol24h: 6900000, pnl7d: 91300, alpha:0.44, consistency:0.48, velocity:0.66, efficiency:0.41, entropy:0.47, topTokens:['WIF','BONK'], venueMix:['RAY','PH'] },
  { wallet:'7k…TT', label:'Basis Trader',   vol24h:22100000, pnl7d:401900, alpha:1.24, consistency:0.58, velocity:0.54, efficiency:0.66, entropy:0.31, topTokens:['SOL','USDC'], venueMix:['JUP','ORCA'] },
  { wallet:'2s…ZZ', label:'Fund MM',        vol24h:35400000, pnl7d:583200, alpha:1.31, consistency:0.67, velocity:0.49, efficiency:0.78, entropy:0.19, topTokens:['SOL','JUP'], venueMix:['JUP'] },
  { wallet:'Dx…W3', label:'Airdrop Farm',   vol24h: 3200000, pnl7d: 21800, alpha:0.12, consistency:0.42, velocity:0.71, efficiency:0.30, entropy:0.62, topTokens:['BONK','WIF'], venueMix:['RAY'] },
];

async function fetchFromClickHouse() {
  // Import dynamically to avoid errors when CH not configured
  const { ch } = await import('@/src/lib/db');

  try {
    const client = ch();
    const result = await client.query({
      query: `
        SELECT
          wallet,
          label,
          vol24h,
          pnl7d,
          alpha,
          consistency,
          velocity,
          efficiency,
          entropy,
          topTokens,
          venueMix
        FROM wallet_features_latest
        WHERE vol24h > 10000
        ORDER BY vol24h DESC
        LIMIT 400
      `,
      format: 'JSONEachRow'
    });

    const rows = await result.json() as any[];
    return rows;
  } catch (error) {
    console.warn('ClickHouse query failed, using SAMPLE data:', error);
    return null;
  }
}

export async function GET() {
  const cached = await kvGet<any>('wallet_rankings:latest');
  if (cached?.wallets) return NextResponse.json(cached);

  // Try ClickHouse first, fall back to SAMPLE
  let rows = await fetchFromClickHouse();
  if (!rows || rows.length === 0) {
    console.log('Using SAMPLE data (ClickHouse not available)');
    rows = SAMPLE;
  }

  // Use AI curation engine v1 (confidence + diversity + anti-noise)
  const ranked = curate(rows, { minVol: 5_000_000, minConf: 0.70, maxEntropy: 0.70, topK: 100 });

  const payload = {
    asOf: new Date().toISOString(),
    method: 'Primus Score v2 (diversified)',
    wallets: ranked
  };

  await kvSet('wallet_rankings:latest', payload, 60); // cache 60s
  return NextResponse.json(payload);
}
