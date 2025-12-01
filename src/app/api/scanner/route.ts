import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // 1. Fetch Trending/Latest Pairs on Solana from DexScreener
    // This gives us the "Hot" coins right now.
    const res = await fetch('https://api.dexscreener.com/latest/dex/pairs/solana', {
      next: { revalidate: 30 }
    });
    const data = await res.json();

    // 2. Format for our "Forensic" UI
    const pairs = (data.pairs || []).slice(0, 30).map((p: any) => {
        // Calculate a "Risk Score" based on Liquidity & Volume ratios
        const liq = p.liquidity?.usd || 0;
        const vol = p.volume?.h24 || 0;
        const fdv = p.fdv || 0;
        
        // Simple heuristic: High Vol + Low Liq = High Risk (Rug Pull likely)
        let riskScore = 20;
        if (liq < 5000) riskScore += 50; // Very low liq
        if (vol > liq * 5) riskScore += 20; // Volume squeeze
        if (fdv > 10000000 && liq < 50000) riskScore = 90; // Artificial FDV

        // Determine "Funding Source" simulation based on age (DexScreener doesn't give wallet source, we infer/mock for now)
        const createdAgo = Date.now() - p.pairCreatedAt;
        const isNew = createdAgo < 3600000; // 1 hour

        return {
            symbol: p.baseToken.symbol,
            name: p.baseToken.name,
            address: p.baseToken.address, // The CA
            price: `$${parseFloat(p.priceUsd).toFixed(6)}`,
            liquidity: `$${(liq / 1000).toFixed(1)}k`,
            age: isNew ? 'GENESIS (1h)' : 'ESTABLISHED',
            volume: `$${(vol / 1000).toFixed(1)}k`,
            risk: Math.min(riskScore, 99),
            // DexScreener provides 24h change
            change: p.priceChange.h24,
            url: p.url
        };
    });

    return NextResponse.json(pairs);
  } catch (error) {
    return NextResponse.json([], { status: 500 });
  }
}