export const runtime = 'nodejs';

import { NextResponse } from 'next/server';
import { kvSet } from '@/src/lib/kv';
import { curate } from '@/src/lib/curation';

/** Fallback SAMPLE data when ClickHouse is not configured */
const SAMPLE = [
  { wallet:'4x…A1', label:'Smart LP #12', vol24h:18400000, pnl7d:312500, alpha:1.12, consistency:0.63, velocity:0.82, efficiency:0.71, entropy:0.22, topTokens:['SOL','JUP'], venueMix:['JUP','PH'] },
  { wallet:'7k…TT', label:'Basis Trader',   vol24h:22100000, pnl7d:401900, alpha:1.24, consistency:0.58, velocity:0.54, efficiency:0.66, entropy:0.31, topTokens:['SOL','USDC'], venueMix:['JUP','ORCA'] },
  { wallet:'2s…ZZ', label:'Fund MM',        vol24h:35400000, pnl7d:583200, alpha:1.31, consistency:0.67, velocity:0.49, efficiency:0.78, entropy:0.19, topTokens:['SOL','JUP'], venueMix:['JUP'] }
];

async function fetchFromClickHouse() {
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

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  // Hardened auth: support both Bearer token and x-cron-secret
  const authHeader = req.headers.get('authorization')?.trim() ?? '';
  const xCron = req.headers.get('x-cron-secret')?.trim() ?? '';

  const bearerToken = `Bearer ${(process.env.PRIMUS_INTERNAL_TOKEN ?? '').trim()}`;
  const cronSecret   = (process.env.CRON_SECRET ?? '').trim();

  const bearerOK = bearerToken.length > 'Bearer '.length && authHeader === bearerToken;
  const cronOK   = cronSecret.length > 0 && xCron === cronSecret;

  if (!bearerOK && !cronOK) {
    return new NextResponse('Unauthorized', { status: 401 });
  }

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

  await kvSet('wallet_rankings:latest', payload, 60);
  return NextResponse.json({ ok: true, count: ranked.length, timestamp: payload.asOf });
}

export const POST = GET;
