'use client';

import { useEffect, useState } from 'react';
import { Activity, TrendingUp } from 'lucide-react';

type SolPrice = {
  price: number;
  change24h: number;
};

export default function TopBar() {
  const [solPrice, setSolPrice] = useState<SolPrice>({ price: 185.2, change24h: 2.1 });
  const [tps, setTps] = useState(2847);
  const [whaleNetflow, setWhaleNetflow] = useState(84);

  useEffect(() => {
    // Fetch live SOL price every 2 seconds
    const fetchPrice = async () => {
      try {
        const response = await fetch('/api/indicators/sol-price', {
          cache: 'no-store',
        });
        const data = await response.json();
        setSolPrice({
          price: data.price,
          change24h: data.change24h,
        });
      } catch (error) {
        console.error('Failed to fetch SOL price:', error);
      }
    };

    fetchPrice();
    const interval = setInterval(fetchPrice, 2000);
    return () => clearInterval(interval);
  }, []);

  const isPositive = solPrice.change24h > 0;

  return (
    <div className="topbar">
      <div className="flex items-center gap-6">
        <div className="logo">PRIMUSQUANT™</div>

        {/* Live SOL Price */}
        <div className="flex items-center gap-2 text-xs">
          <div className="live-dot" />
          <span className="text-[--text-muted]">SOL</span>
          <span className="font-bold text-[--text]">${solPrice.price.toFixed(2)}</span>
          <span className={isPositive ? 'positive' : 'negative'}>
            {isPositive ? '▲' : '▼'} {Math.abs(solPrice.change24h).toFixed(2)}%
          </span>
        </div>

        {/* TPS Counter */}
        <div className="flex items-center gap-2 text-xs">
          <Activity size={14} className="text-[--mint]" />
          <span className="text-[--text-muted]">TPS</span>
          <span className="font-bold text-[--mint]">{tps.toLocaleString()}</span>
        </div>

        {/* Whale Netflow */}
        <div className="flex items-center gap-2 text-xs">
          <TrendingUp size={14} className="text-[--purple]" />
          <span className="text-[--text-muted]">Whale 24h</span>
          <span className="font-bold text-[--purple]">+${whaleNetflow}M</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="btn btn-phantom">Connect Wallet</button>
      </div>
    </div>
  );
}
