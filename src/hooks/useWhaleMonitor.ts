import { useState, useEffect } from 'react';

export const useWhaleMonitor = () => {
  const [whales, setWhales] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWhales = async () => {
      try {
        const res = await fetch('/api/whales');
        if (res.ok) {
          const data = await res.json();
          setWhales(data);
        }
      } catch (error) {
        console.error('Whale fetch failed', error);
      } finally {
        setLoading(false);
      }
    };

    fetchWhales();
    const interval = setInterval(fetchWhales, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, []);

  return { whales, loading };
};