'use client';

import { useEffect, useState } from 'react';
import { Activity } from 'lucide-react';
import Link from 'next/link';

type SolPrice = {
  price: number;
  change24h: number;
};

type TopBarProProps = {
  onConnectWallet: () => void;
  isConnected: boolean;
};

export default function TopBarPro({ onConnectWallet, isConnected }: TopBarProProps) {
  const [solPrice, setSolPrice] = useState<SolPrice>({ price: 185.2, change24h: 2.1 });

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
      <div className="flex items-center gap-8">
        <div className="logo">PRIMUS INSIGHTS™</div>

        {/* Navigation Links */}
        <nav className="flex items-center gap-4">
          <Link href="/pro" className="text-xs text-[--text-muted] hover:text-[--text] transition">
            Terminal
          </Link>
          <Link href="/reports" className="text-xs text-[--text-muted] hover:text-[--text] transition">
            Reports
          </Link>
          <Link href="/settings" className="text-xs text-[--text-muted] hover:text-[--text] transition">
            Settings
          </Link>
        </nav>

        {/* Live SOL Price */}
        <div className="flex items-center gap-3 text-sm">
          <div className="live-dot" />
          <span className="text-[--text-muted] font-mono">SOL</span>
          <span className="font-bold text-[--text] font-mono text-lg">
            ${solPrice.price.toFixed(2)}
          </span>
          <span className={`font-mono ${isPositive ? 'positive' : 'negative'}`}>
            {isPositive ? '▲' : '▼'} {Math.abs(solPrice.change24h).toFixed(2)}%
          </span>
        </div>

        {/* Live TPS */}
        <div className="flex items-center gap-2 text-xs text-[--text-muted]">
          <Activity size={14} className="text-[--red]" />
          <span className="font-mono">TPS: 2,847</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {isConnected ? (
          <div className="flex items-center gap-2 px-4 py-2 bg-[--red-10] border border-[--red] rounded-[--radius]">
            <div className="w-2 h-2 bg-[--red] rounded-full" />
            <span className="text-xs font-mono">PRO ACTIVE</span>
          </div>
        ) : (
          <button onClick={onConnectWallet} className="btn btn-primary pulse-red">
            Connect Wallet
          </button>
        )}
      </div>
    </div>
  );
}
