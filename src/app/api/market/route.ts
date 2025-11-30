import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // 1. Fetch Real Price from Jupiter (Server-side fetch avoids CORS)
    const priceRes = await fetch('https://api.jup.ag/price/v2?ids=So11111111111111111111111111111111111111112', {
      next: { revalidate: 10 } // Cache for 10 seconds to prevent rate limiting
    });
    const priceData = await priceRes.json();
    const price = priceData.data?.So11111111111111111111111111111111111111112?.price || '0.00';

    // 2. Fetch Real TPS from Solana Public RPC
    const rpcRes = await fetch('https://api.mainnet-beta.solana.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "getRecentPerformanceSamples",
        params: [1]
      }),
      next: { revalidate: 10 }
    });
    const rpcData = await rpcRes.json();
    
    let tps = 0;
    if (rpcData.result && rpcData.result.length > 0) {
      const sample = rpcData.result[0];
      tps = Math.round(sample.numTransactions / sample.samplePeriodSecs);
    }

    // Return the clean, REAL data to our frontend
    return NextResponse.json({
      price: parseFloat(price).toFixed(2),
      tps: tps
    });

  } catch (error) {
    console.error('Market Data API Error:', error);
    // Even on error, return a structured JSON so the frontend doesn't crash
    // We return nulls to indicate "Data Unavailable" rather than fake data
    return NextResponse.json({ price: null, tps: null }, { status: 500 });
  }
}