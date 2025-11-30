import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');

  try {
    // ---------------------------------------------------------
    // 1. ORDERBOOK DATA (From Binance Public API)
    // ---------------------------------------------------------
    if (type === 'depth') {
      const res = await fetch('https://api.binance.com/api/v3/depth?symbol=SOLUSDT&limit=10', {
        next: { revalidate: 5 }
      });
      const data = await res.json();
      
      // Transform into our UI format
      const asks = data.asks.map((a: string[]) => ({ 
        price: parseFloat(a[0]), 
        size: parseFloat(a[1]), 
        total: parseFloat(a[0]) * parseFloat(a[1]),
        type: parseFloat(a[1]) > 1000 ? 'Market Maker' : 'Retail' 
      })).reverse(); // Asks need to be descending for the list

      const bids = data.bids.map((b: string[]) => ({ 
        price: parseFloat(b[0]), 
        size: parseFloat(b[1]), 
        total: parseFloat(b[0]) * parseFloat(b[1]),
        type: parseFloat(b[1]) > 1000 ? 'Inst. Buy' : 'Retail'
      }));

      return NextResponse.json({ asks, bids });
    }

    // ---------------------------------------------------------
    // 2. FUNDING RATES (From Drift Protocol)
    // ---------------------------------------------------------
    if (type === 'funding') {
      // Drift's API for perp markets
      const res = await fetch('https://mainnet-beta.api.drift.trade/fundingRates?marketIndex=0&limit=1', {
        next: { revalidate: 60 }
      });
      const data = await res.json();
      
      // Calculate APR: (Funding Rate * 24 * 365) / 100 (Simplified)
      // Drift returns rate as a very small number, usually hourly
      const latest = data.fundingRates?.[0];
      const hourlyRate = latest ? parseFloat(latest.fundingRate) / 1000000 : 0; // Drift precision adjustment
      const apr = (hourlyRate * 24 * 365 * 100).toFixed(2) + '%';
      
      return NextResponse.json({ 
        driftApr: apr, 
        lastUpdated: latest?.ts 
      });
    }

    return NextResponse.json({ error: 'Invalid type' }, { status: 400 });

  } catch (error) {
    console.error('Quant API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
  }
}