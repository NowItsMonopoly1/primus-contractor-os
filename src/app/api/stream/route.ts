import { NextResponse } from 'next/server';

// Kraken-listed Solana ecosystem tokens (Verified / Institutional Grade)
const KRAKEN_SOL_WHITELIST = ['SOL', 'WIF', 'BONK', 'PYTH', 'JTO', 'HNT', 'RENDER', 'JUP', 'RAY', 'ORCA', 'MNGO', 'SRM', 'FIDA', 'STEP', 'COPE', 'ATLAS', 'POLIS', 'SBR', 'SLND', 'PORT'];

export async function GET() {
  try {
    // --- SOURCE 1: DEXSCREENER (The "Wild West" - All Pairs) ---
    const dexRes = await fetch('https://api.dexscreener.com/latest/dex/pairs/solana', {
      next: { revalidate: 10 } // Fresh data every 10s
    });
    const dexData = await dexRes.json();
    const rawPairs = dexData.pairs || [];

    // --- SOURCE 2: KRAKEN VERIFICATION (Cross-reference for "Blue Chips") ---
    // We use a static whitelist for speed; could fetch live from Kraken API
    // This differentiates "Verified Institutional" from "Degen Speculation"

    // 2. THE QUANT LOGIC (Dual-Source Analysis)
    const anomalies: Array<{
      id: string;
      time: string;
      type: string;
      symbol: string;
      mint: string;
      price: string;
      message: string;
      confidence: number | string;
      badge: string;
      tier: 'INSTITUTIONAL' | 'DEGEN' | 'HYBRID';
    }> = [];

    for (const p of rawPairs) {
      // Basic Hygiene: Ignore dust pools
      if (!p.liquidity?.usd || p.liquidity.usd < 1000) continue;

      // Check if this is a Kraken-Verified "Blue Chip" token
      const isVerified = KRAKEN_SOL_WHITELIST.includes(p.baseToken.symbol);
      
      const liq = p.liquidity.usd;
      const vol1h = p.volume?.h1 || 0;
      const vol24h = p.volume?.h24 || 0;
      const fdv = p.fdv || 0;
      const change1h = p.priceChange?.h1 || 0;
      const change5m = p.priceChange?.m5 || 0;
      const buys = p.txns?.h1?.buys || 0;
      const sells = p.txns?.h1?.sells || 0;

      // === TIER 1: INSTITUTIONAL SIGNALS (Kraken-Verified Assets) ===
      
      // --- SIGNAL: "INSTITUTIONAL BREAKOUT" ---
      // Verified token with significant move and volume
      if (isVerified && change1h > 3 && vol1h > 100000) {
        anomalies.push({
          id: p.pairAddress + 'INST',
          time: new Date().toISOString(),
          type: 'INSTITUTIONAL_MOVE',
          symbol: p.baseToken.symbol,
          mint: p.baseToken.address,
          price: p.priceUsd,
          message: `KRAKEN VERIFIED: +${change1h.toFixed(1)}% move on $${(vol1h/1000).toFixed(0)}k volume. Major liquidity inflow detected.`,
          confidence: 95,
          badge: 'VERIFIED ASSET',
          tier: 'INSTITUTIONAL'
        });
      }

      // --- SIGNAL: "INSTITUTIONAL ACCUMULATION" ---
      // Verified token with strong buy pressure
      if (isVerified && buys > (sells * 2) && buys > 100 && vol1h > 50000) {
        anomalies.push({
          id: p.pairAddress + 'IACC',
          time: new Date().toISOString(),
          type: 'INSTITUTIONAL_ACCUMULATION',
          symbol: p.baseToken.symbol,
          mint: p.baseToken.address,
          price: p.priceUsd,
          message: `BLUE CHIP ACCUMULATION: ${buys} Buys vs ${sells} Sells. Institutional flow confirmed on verified asset.`,
          confidence: 93,
          badge: 'SMART MONEY',
          tier: 'INSTITUTIONAL'
        });
      }

      // === TIER 2: DEGEN SIGNALS (Unverified / New Pairs) ===
      
      // --- SIGNAL: "GENESIS VOLATILITY" ---
      // New/unverified token with volume exceeding liquidity (extreme speculation)
      if (!isVerified && vol1h > liq && change1h > 10 && liq > 5000) {
        anomalies.push({
          id: p.pairAddress + 'GEN',
          time: new Date().toISOString(),
          type: 'GENESIS_VOLATILITY',
          symbol: p.baseToken.symbol,
          mint: p.baseToken.address,
          price: p.priceUsd,
          message: `NEW PAIR: Volume ($${(vol1h/1000).toFixed(0)}k) exceeds Liquidity ($${(liq/1000).toFixed(0)}k). High velocity degen speculation.`,
          confidence: 72,
          badge: 'HIGH RISK / REWARD',
          tier: 'DEGEN'
        });
      }

      // --- SIGNAL: "MOMENTUM SQUEEZE" ---
      // Volume > 50% of liquidity with strong price action
      if (vol1h > (liq * 0.5) && change1h > 5 && buys > 10 && liq > 5000) {
        anomalies.push({
          id: p.pairAddress + 'SQZ',
          time: new Date().toISOString(),
          type: 'VOL_SQUEEZE',
          symbol: p.baseToken.symbol,
          mint: p.baseToken.address,
          price: p.priceUsd,
          message: `High Velocity: $${(vol1h/1000).toFixed(1)}k Vol (1h) is ${(vol1h/liq*100).toFixed(0)}% of Liq. ${isVerified ? 'Verified asset momentum.' : 'Smart money driving pressure.'}`,
          confidence: isVerified ? 90 : Math.min(85 + (change1h / 2), 89),
          badge: 'HIGH MOMENTUM',
          tier: isVerified ? 'INSTITUTIONAL' : 'HYBRID'
        });
      }

      // === TIER 3: UNIVERSAL SIGNALS (Both Verified & Unverified) ===

      // --- SIGNAL: "WHALE ACCUMULATION" ---
      // Strong buy imbalance across any token class
      if (buys > (sells * 2.5) && buys > 150 && liq > 25000) {
        anomalies.push({
          id: p.pairAddress + 'ACC',
          time: new Date().toISOString(),
          type: 'ORDER_FLOW_IMBALANCE',
          symbol: p.baseToken.symbol,
          mint: p.baseToken.address,
          price: p.priceUsd,
          message: `BID PRESSURE: ${buys} Buys vs ${sells} Sells. ${isVerified ? 'Institutional' : 'Whale'} accumulation active.`,
          confidence: isVerified ? 91 : 86,
          badge: isVerified ? 'INSTITUTIONAL FLOW' : 'WHALE ACTIVITY',
          tier: isVerified ? 'INSTITUTIONAL' : 'HYBRID'
        });
      }

      // --- SIGNAL: "FAST BREAKOUT" ---
      // Rapid 5m price spike with volume confirmation
      if (change5m > 3 && vol1h > 10000 && buys > 20) {
         anomalies.push({
          id: p.pairAddress + 'BRK',
          time: new Date().toISOString(),
          type: 'BREAKOUT_DETECTED',
          symbol: p.baseToken.symbol,
          mint: p.baseToken.address,
          price: p.priceUsd,
          message: `Volatility Spike: +${change5m.toFixed(1)}% in 5m on $${(vol1h/1000).toFixed(0)}k volume. ${isVerified ? 'Verified asset breakout.' : 'Momentum algo triggered.'}`,
          confidence: isVerified ? 89 : 82,
          badge: 'FAST SCALP',
          tier: isVerified ? 'INSTITUTIONAL' : 'DEGEN'
        });
      }

      // --- SIGNAL: "ACTIVITY SPIKE" (Heartbeat / Medium Priority) ---
      // Keeps feed alive during quiet markets
      if (change1h > 2 && vol1h > 5000 && liq > 10000 && buys > 5) {
         anomalies.push({
          id: p.pairAddress + 'ACT',
          time: new Date().toISOString(),
          type: 'VOL_ACTIVITY',
          symbol: p.baseToken.symbol,
          mint: p.baseToken.address,
          price: p.priceUsd,
          message: `Elevated Activity: +${change1h.toFixed(1)}% on $${(vol1h/1000).toFixed(0)}k volume. ${isVerified ? 'Verified asset waking up.' : 'Market activity detected.'}`,
          confidence: isVerified ? 70 : 62,
          badge: 'ACTIVE MONITORING',
          tier: isVerified ? 'INSTITUTIONAL' : 'HYBRID'
        });
      }
    }

    // 3. SORT BY CONFIDENCE & RETURN (Institutions first, then Degens)
    const sorted = anomalies
        .sort((a, b) => Number(b.confidence) - Number(a.confidence))
        .slice(0, 50);

    return NextResponse.json(sorted);

  } catch (error) {
    console.error("Scanner Error:", error);
    return NextResponse.json([], { status: 500 });
  }
}