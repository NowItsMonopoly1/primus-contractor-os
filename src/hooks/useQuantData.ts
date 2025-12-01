import { useState, useEffect } from 'react';

// Hook for Liquidity/Orderbook
export const useOrderbook = () => {
  const [asks, setAsks] = useState<any[]>([]);
  const [bids, setBids] = useState<any[]>([]);
  const [spread, setSpread] = useState<number | null>(null);
  const [source, setSource] = useState<string>('BINANCE');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await fetch('/api/quant?type=depth');
        const data = await res.json();
        if (data.asks) setAsks(data.asks);
        if (data.bids) setBids(data.bids);
        if (data.spread) setSpread(data.spread);
        if (data.source) setSource(data.source);
        setLoading(false);
      } catch (e) {
        console.error(e);
      }
    };
    fetchBook();
    const interval = setInterval(fetchBook, 3000); // 3s refresh for orderbook
    return () => clearInterval(interval);
  }, []);

  return { asks, bids, spread, source, loading };
};

// Hook for Funding Rates
export const useFundingRates = () => {
  const [driftApr, setDriftApr] = useState<string>('Checking...');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const res = await fetch('/api/quant?type=funding');
        const data = await res.json();
        if (data.driftApr) setDriftApr(data.driftApr);
        setLoading(false);
      } catch (e) {
        console.error(e);
      }
    };
    fetchRates();
    // Funding rates change slowly, 60s is fine
    const interval = setInterval(fetchRates, 60000); 
    return () => clearInterval(interval);
  }, []);

  return { driftApr, loading };
};

// Hook for Market Regime (Fear & Greed)
export const useMarketRegime = () => {
  const [regime, setRegime] = useState({ score: 50, sentiment: 'Neutral', label: 'ANALYZING...' });
  
  useEffect(() => {
    const fetchRegime = async () => {
      try {
        const res = await fetch('/api/quant?type=regime');
        const data = await res.json();
        if (data.regime) {
          setRegime({
            score: data.score,
            sentiment: data.sentiment,
            label: data.regime
          });
        }
      } catch (e) { console.error(e); }
    };
    fetchRegime();
  }, []);

  return regime;
};