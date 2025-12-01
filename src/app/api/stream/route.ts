import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // 1. Fetch Real Token List (Jupiter Strict) to get valid tickers/mints
    const res = await fetch('https://token.jup.ag/strict');
    const tokens = await res.json();

    // Pick random high-quality tokens to simulate "Alpha Events"
    const targets = ['JUP', 'WIF', 'BONK', 'PYTH', 'JTO', 'RAY', 'RENDER', 'HNT', 'POPCAT', 'CLOUD'];
    const candidates = tokens.filter((t: any) => targets.includes(t.symbol));

    // 2. Generate "Quant Signals" (The Value Prop)
    // In a real app, this would come from your backend analyzing Helius webhooks.
    const signals = Array.from({ length: 15 }).map((_, i) => {
      const token = candidates[Math.floor(Math.random() * candidates.length)];
      const type = Math.random() > 0.5 ? 'WHALE_ACCUMULATION' : 'INSIDER_MINT';

      return {
        id: Math.random().toString(36),
        time: new Date(Date.now() - (i * 1000 * 60 * Math.random() * 5)).toISOString(), // Staggered times
        type: type,
        symbol: token.symbol,
        mint: token.address,
        price: (Math.random() * 10).toFixed(4),
        // The Narrative (Why should I buy?)
        message: type === 'WHALE_ACCUMULATION'
          ? `Smart Wallet (Win Rate: 82%) added $${(10 + Math.random()*50).toFixed(1)}k position.`
          : `Fresh Wallet funded by Coinbase just bought 2.5% of supply.`,
        confidence: Math.floor(80 + Math.random() * 19), // 80-99%
        source: 'HELIUS_RPC'
      };
    }).sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());

    return NextResponse.json(signals);
  } catch (error) {
    return NextResponse.json([], { status: 500 });
  }
}