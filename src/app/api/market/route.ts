import { NextResponse } from 'next/server';

export async function GET() {
  try {
    let price = '0.00';
    let source = 'NONE';

    // ---------------------------------------------------------
    // STRATEGY 1: JUPITER AGGREGATOR (Primary - Fastest)
    // ---------------------------------------------------------
    try {
      const jupRes = await fetch('https://api.jup.ag/price/v2?ids=So11111111111111111111111111111111111111112', {
        next: { revalidate: 10 }
      });

      if (jupRes.ok) {
        const jupData = await jupRes.json();
        const p = jupData.data?.So11111111111111111111111111111111111111112?.price;
        if (p) {
          price = parseFloat(p).toFixed(2);
          source = 'JUPITER';
        }
      }
    } catch (e) {
      console.warn('Jupiter API failed, switching to backup...');
    }

    // ---------------------------------------------------------
    // STRATEGY 2: COINGECKO (Backup - Reliable)
    // ---------------------------------------------------------
    if (source === 'NONE') {
      try {
        const cgRes = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd', {
          next: { revalidate: 30 }
        });

        if (cgRes.ok) {
          const cgData = await cgRes.json();
          if (cgData.solana?.usd) {
            price = parseFloat(cgData.solana.usd).toFixed(2);
            source = 'COINGECKO';
          }
        }
      } catch (e) {
        console.error('CoinGecko API failed.');
      }
    }

    // ---------------------------------------------------------
    // FETCH TPS (SOLANA RPC)
    // ---------------------------------------------------------
    let tps = 0;
    try {
      const rpcRes = await fetch('https://api.mainnet-beta.solana.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "getRecentPerformanceSamples",
          params: [1]
        }),
        next: { revalidate: 5 }
      });
      const rpcData = await rpcRes.json();

      if (rpcData.result && rpcData.result.length > 0) {
        const sample = rpcData.result[0];
        tps = Math.round(sample.numTransactions / sample.samplePeriodSecs);
      }
    } catch (e) {
      console.warn('RPC TPS fetch failed');
    }

    return NextResponse.json({
      price: price,
      tps: tps,
      source: source
    });

  } catch (error) {
    return NextResponse.json({ price: null, tps: null }, { status: 500 });
  }
}