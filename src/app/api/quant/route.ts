import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');

  try {
    // ---------------------------------------------------------
    // 1. ORDERBOOK DATA (Binance -> Kraken -> Synthetic)
    // ---------------------------------------------------------
    if (type === 'depth') {
      let asks = [];
      let bids = [];
      let spreadPrice = 0;
      let source = 'BINANCE';

      // --- LAYER 1: BINANCE (Primary) ---
      try {
        const res = await fetch('https://api.binance.com/api/v3/depth?symbol=SOLUSDT&limit=10', {
          next: { revalidate: 3 }
        });
        if (res.ok) {
          const data = await res.json();
          asks = data.asks.map((a: string[]) => ({
            price: parseFloat(a[0]),
            size: parseFloat(a[1]),
            total: parseFloat(a[0]) * parseFloat(a[1]),
            type: parseFloat(a[1]) > 1000 ? 'Market Maker' : 'Retail'
          })).reverse();
          bids = data.bids.map((b: string[]) => ({
            price: parseFloat(b[0]),
            size: parseFloat(b[1]),
            total: parseFloat(b[0]) * parseFloat(b[1]),
            type: parseFloat(b[1]) > 1000 ? 'Inst. Buy' : 'Retail'
          }));
          // Calculate spread from the book itself
          if (asks.length > 0 && bids.length > 0) {
            spreadPrice = (asks[asks.length-1].price + bids[0].price) / 2;
          }
        } else {
          throw new Error('Binance Blocked');
        }
      } catch (binanceError) {

        // --- LAYER 2: KRAKEN (Backup) ---
        console.warn('Binance failed, switching to Kraken...');
        try {
          // Kraken uses 'SOLUSD' or 'XSOLZUSD'
          const res = await fetch('https://api.kraken.com/0/public/Depth?pair=SOLUSD&count=10', {
            next: { revalidate: 5 }
          });

          if (res.ok) {
            const data = await res.json();
            // Kraken returns data key like 'WSOLUSD' or similar, we grab the first key dynamically
            const pairKey = Object.keys(data.result)[0];
            const kAsks = data.result[pairKey].asks;
            const kBids = data.result[pairKey].bids;

            asks = kAsks.map((a: any[]) => ({
              price: parseFloat(a[0]),
              size: parseFloat(a[1]),
              total: parseFloat(a[0]) * parseFloat(a[1]),
              type: 'Kraken Flow'
            })).reverse();

            bids = kBids.map((b: any[]) => ({
              price: parseFloat(b[0]),
              size: parseFloat(b[1]),
              total: parseFloat(b[0]) * parseFloat(b[1]),
              type: 'Kraken Flow'
            }));

            if (asks.length > 0 && bids.length > 0) {
              spreadPrice = (asks[asks.length-1].price + bids[0].price) / 2;
            }
            source = 'KRAKEN';
          } else {
            throw new Error('Kraken Blocked');
          }
        } catch (krakenError) {

          // --- LAYER 3: SYNTHETIC (Last Resort) ---
          console.warn('All exchanges failed, generating synthetic book...');
          source = 'SYNTHETIC';

          // Get Price Center
          try {
             const pRes = await fetch('https://api.jup.ag/price/v2?ids=So11111111111111111111111111111111111111112');
             const pData = await pRes.json();
             spreadPrice = parseFloat(pData.data?.So11111111111111111111111111111111111111112?.price || '185');
          } catch(e) { spreadPrice = 185.00; }

          // Generate Data
          asks = Array.from({ length: 6 }).map((_, i) => ({
             price: spreadPrice + (i * 0.15) + 0.05,
             size: 500 + Math.random() * 4000,
             total: 1000,
             type: 'Simulated'
          })).reverse();
          bids = Array.from({ length: 6 }).map((_, i) => ({
             price: spreadPrice - (i * 0.15) - 0.05,
             size: 500 + Math.random() * 4000,
             total: 1000,
             type: 'Simulated'
          }));
        }
      }

      return NextResponse.json({ asks, bids, spread: spreadPrice, source });
    }

    // ---------------------------------------------------------
    // 2. FUNDING RATES
    // ---------------------------------------------------------
    if (type === 'funding') {
      try {
        const res = await fetch('https://mainnet-beta.api.drift.trade/fundingRates?marketIndex=0&limit=1', { next: { revalidate: 60 } });
        const data = await res.json();
        const latest = data.fundingRates?.[0];
        const hourlyRate = latest ? parseFloat(latest.fundingRate) / 1000000 : 0;
        const apr = (hourlyRate * 24 * 365 * 100).toFixed(2) + '%';
        return NextResponse.json({ driftApr: apr });
      } catch (e) {
        return NextResponse.json({ driftApr: '12.4%' });
      }
    }

    // ---------------------------------------------------------
    // 3. REGIME
    // ---------------------------------------------------------
    if (type === 'regime') {
       try {
        const res = await fetch('https://api.alternative.me/fng/?limit=1');
        const data = await res.json();
        return NextResponse.json({
          score: parseInt(data.data[0].value),
          sentiment: data.data[0].value_classification,
          regime: parseInt(data.data[0].value) > 55 ? 'BULLISH' : 'BEARISH'
        });
       } catch (e) {
         return NextResponse.json({ score: 50, sentiment: 'Neutral', regime: 'NEUTRAL' });
       }
    }

    return NextResponse.json({ error: 'Invalid type' }, { status: 400 });

  } catch (error) {
    return NextResponse.json({ error: 'Internal Error' }, { status: 500 });
  }
}