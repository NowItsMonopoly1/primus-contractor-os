import { NextResponse } from 'next/server';
import { ch } from '@/src/lib/db';

export const dynamic = 'force-dynamic';

type Row = { wallet: string; vol24h: number; pnl7d: number };

export async function GET() {
  // Disable when ClickHouse is turned off
  if (process.env.FEATURE_CLICKHOUSE !== '1') {
    return NextResponse.json({ ok: true, mode: 'disabled', rows: [] });
  }

  try {
    const client = ch();
    const rs = await client.query({
      query: `SELECT wallet, vol24h, pnl7d
              FROM wallet_features_latest
              ORDER BY vol24h DESC
              LIMIT 3`,
      format: 'JSONEachRow',
    });
    const rows = (await rs.json<Row[]>()) || [];
    return NextResponse.json({ ok: true, rows });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
