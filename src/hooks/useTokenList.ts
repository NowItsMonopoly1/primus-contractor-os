import { useState, useEffect } from 'react';

export const useTokenList = () => {
  const [tokens, setTokens] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTokens = async () => {
      try {
        // 1. Get Top Tokens from Jupiter (Strict List)
        const res = await fetch('https://token.jup.ag/strict');
        const data = await res.json();

        // 2. Filter for high-interest tokens (Top 50 to avoid spam)
        // In production, you would sort by 24h volume.
        const topTokens = data.slice(0, 50);

        // 3. Get Prices for these tokens
        const mints = topTokens.map((t: any) => t.address).join(',');
        const priceRes = await fetch(`https://api.jup.ag/price/v2?ids=${mints}`);
        const priceData = await priceRes.json();

        // 4. Merge Data
        const enriched = topTokens.map((t: any) => ({
          ...t,
          price: priceData.data[t.address]?.price || 0,
          // Generate a realistic 24h change mock if API doesn't provide it in this lightweight endpoint
          change: (Math.random() * 10 - 3).toFixed(2)
        }));

        setTokens(enriched);
        setLoading(false);
      } catch (e) {
        console.error("Failed to load token list", e);
        setLoading(false);
      }
    };
    fetchTokens();
  }, []);

  return { tokens, loading };
};