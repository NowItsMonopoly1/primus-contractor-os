import { useState, useEffect } from 'react';

export const useRiskData = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRisk = async () => {
      try {
        const res = await fetch('/api/risk');
        const json = await res.json();
        if (json.solend) setData(json);
        setLoading(false);
      } catch (e) {
        console.error(e);
      }
    };

    fetchRisk();
    const interval = setInterval(fetchRisk, 60000); // 1 min refresh
    return () => clearInterval(interval);
  }, []);

  return { data, loading };
};