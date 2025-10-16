// src/app/api/debug/ch/route.ts
import { NextResponse } from 'next/server';
import { ch } from '@/src/lib/db';

export async function GET(){
  try {
    const client = ch();
    const { data } = await client.query({
      query: `SELECT wallet, vol24h, pnl7d FROM wallet_features_latest ORDER BY vol24h DESC LIMIT 3`,
      format: 'JSONEachRow'
    });
    const rows = await data.json();
    return NextResponse.json({ ok: true, rows });
  } catch (e:any) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
