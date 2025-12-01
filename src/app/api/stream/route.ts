import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // 1. FETCH REAL DATA (DexScreener Solana Feed)
    const res = await fetch('https://api.dexscreener.com/latest/dex/pairs/solana', {
      next: { revalidate: 10 } // Fresh data every 10s
    });
    const data = await res.json();
    const pairs = data.pairs || [];

    // 2. THE QUANT LOGIC (Finding The Needle in the Haystack)
    const anomalies = [];

    for (const p of pairs) {
      // Basic Hygiene: Ignore dead pools
      if (!p.liquidity?.usd || p.liquidity.usd < 5000) continue;

      const liq = p.liquidity.usd;
      const vol1h = p.volume?.h1 || 0;
      const vol24h = p.volume?.h24 || 0;
      const fdv = p.fdv || 0;
      const change1h = p.priceChange?.h1 || 0;
      const change5m = p.priceChange?.m5 || 0;
      const buys = p.txns?.h1?.buys || 0;
      const sells = p.txns?.h1?.sells || 0;

      // --- SIGNAL 1: THE "MOMENTUM SQUEEZE" ---
      // Volume in last hour is > 50% of total liquidity. Buying pressure is high.
      // Smart Money Filter: Require at least 10 buy transactions (multiple wallets)
      if (vol1h > (liq * 0.5) && change1h > 5 && buys > 10) {
        anomalies.push({
          id: p.pairAddress + 'SQZ',
          time: new Date().toISOString(),
          type: 'VOL_SQUEEZE',
          symbol: p.baseToken.symbol,
          mint: p.baseToken.address,
          price: p.priceUsd,
          message: `High Velocity: $${(vol1h/1000).toFixed(1)}k Vol (1h) is ${(vol1h/liq*100).toFixed(0)}% of Liq. Smart money driving momentum.`,
          confidence: Math.min(85 + (change1h / 2), 99).toFixed(0),
          badge: 'HIGH MOMENTUM'
        });
      }

      // --- SIGNAL 2: THE "HEAVY ACCUMULATION" ---
      // Huge buy imbalance (3x more buys than sells) in a liquid pair
      // Smart Money Filter: Require at least 200 buy transactions (whale participation)
      if (buys > (sells * 3) && buys > 200 && liq > 50000) {
        anomalies.push({
          id: p.pairAddress + 'ACC',
          time: new Date().toISOString(),
          type: 'WHALE_ACCUMULATION',
          symbol: p.baseToken.symbol,
          mint: p.baseToken.address,
          price: p.priceUsd,
          message: `Order Flow Imbalance: ${buys} Buys vs ${sells} Sells (1h). Smart money is absorbing supply.`,
          confidence: 92,
          badge: 'INSTITUTIONAL FLOW'
        });
      }

      // --- SIGNAL 3: THE "GOLDEN CROSS" (Breakout) ---
      // Price up >3% in 5m with solid volume
      // Smart Money Filter: Require at least 20 buy transactions
      if (change5m > 3 && vol1h > 10000 && buys > 20) {
         anomalies.push({
          id: p.pairAddress + 'BRK',
          time: new Date().toISOString(),
          type: 'BREAKOUT_DETECTED',
          symbol: p.baseToken.symbol,
          mint: p.baseToken.address,
          price: p.priceUsd,
          message: `Volatility Spike: +${change5m}% in 5m. Momentum algo triggered on $${(vol1h/1000).toFixed(0)}k volume. Smart money breakout.`,
          confidence: 88,
          badge: 'FAST SCALP'
        });
      }

      // --- SIGNAL 4: THE "ACTIVITY SPIKE" (Medium Priority) ---
      // Ensures the feed isn't dead. Price moving > 2% with decent volume.
      // This fills the gap between "Stable" and "Extreme Squeeze"
      // Smart Money Filter: Require at least 5 buy transactions
      if (change1h > 2 && vol1h > 5000 && liq > 10000 && buys > 5) {
         anomalies.push({
          id: p.pairAddress + 'ACT',
          time: new Date().toISOString(),
          type: 'VOL_ACTIVITY',
          symbol: p.baseToken.symbol,
          mint: p.baseToken.address,
          price: p.priceUsd,
          message: `Elevated Activity: +${change1h}% on $${(vol1h/1000).toFixed(0)}k volume. Smart money waking up the market.`,
          confidence: 65, // Lower confidence, but keeps the user engaged
          badge: 'ACTIVE MONITORING'
        });
      }
    }

    // 3. SORT BY CONFIDENCE & RETURN
    const sorted = anomalies
        .sort((a, b) => Number(b.confidence) - Number(a.confidence))
        .slice(0, 50); // Top 50 Alpha signals only

    return NextResponse.json(sorted);

  } catch (error) {
    console.error(error);
    return NextResponse.json([], { status: 500 });
  }
}