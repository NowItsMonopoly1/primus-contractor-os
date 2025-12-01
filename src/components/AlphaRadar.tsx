'use client';
import React, { useState, useEffect } from 'react';
import { Zap, Activity, BarChart3, ArrowUpRight, ShieldCheck, Flame } from 'lucide-react';

interface Signal {
  id: string;
  time: string;
  type: string;
  symbol: string;
  mint: string;
  message: string;
  confidence: number;
  badge: string;
  price: string;
}

const AlphaRadar = ({ onTrade }: { onTrade: (mint: string) => void }) => {
  const [signals, setSignals] = useState<Signal[]>([]);
  const [selectedSignal, setSelectedSignal] = useState<Signal | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSignals = async () => {
      try {
        const res = await fetch('/api/stream?t=' + Date.now());
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setSignals(data);
          // Auto-select the first one so the chart isn't empty
          if (!selectedSignal) setSelectedSignal(data[0]);
        }
        setLoading(false);
      } catch (e) { 
        console.error('AlphaRadar fetch error:', e);
        setLoading(false);
      }
    };
    fetchSignals();
    const interval = setInterval(fetchSignals, 5000);
    return () => clearInterval(interval);
  }, [selectedSignal]);

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col md:flex-row gap-4 p-4 animate-in fade-in">
      
      {/* LEFT: THE KILL LIST (Signals) */}
      <div className="w-full md:w-1/3 flex flex-col gap-2 h-full">
        <div className="flex items-center justify-between px-2 pb-2 border-b border-gray-800">
          <h2 className="text-gray-400 font-mono text-xs font-bold uppercase flex items-center gap-2">
            <Activity size={12} className="text-green-500" /> Live Targets
          </h2>
          <span className="text-[10px] text-gray-600 font-mono">{signals.length} Active</span>
        </div>
        
        <div className="flex-1 overflow-y-auto pr-1 space-y-1 scrollbar-thin scrollbar-thumb-gray-800">
          {loading ? (
            <div className="text-center py-10 text-[10px] text-gray-500 animate-pulse">SCANNING MEMPOOL...</div>
          ) : signals.length === 0 ? (
            <div className="text-center py-10 text-[10px] text-gray-500">NO TARGETS AVAILABLE</div>
          ) : signals.map((s) => (
            <div 
              key={s.id}
              onClick={() => setSelectedSignal(s)}
              className={`cursor-pointer p-3 rounded border transition-all flex flex-col gap-1 ${
                selectedSignal?.id === s.id 
                ? 'bg-[#111] border-green-500/50 shadow-[0_0_10px_rgba(34,197,94,0.1)]' 
                : 'bg-[#0a0a0a] border-gray-800 hover:border-gray-600 hover:bg-[#0f0f0f]'
              }`}
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-bold font-mono ${selectedSignal?.id === s.id ? 'text-green-400' : 'text-gray-200'}`}>
                    {s.symbol}
                  </span>
                  <span className={`text-[8px] px-1 rounded border ${
                    s.badge === 'VERIFIED ASSET' || s.badge.includes('VERIFIED') ? 'text-blue-400 border-blue-900 bg-blue-950/20' : 
                    s.badge === 'HIGH RISK / REWARD' || s.badge === 'DEGEN' ? 'text-orange-400 border-orange-900 bg-orange-950/20' : 
                    'text-gray-500 border-gray-800 bg-gray-950/20'
                  }`}>
                    {s.badge === 'VERIFIED ASSET' ? 'VERIFIED' : s.badge === 'HIGH RISK / REWARD' ? 'DEGEN' : s.badge}
                  </span>
                </div>
                <span className="text-[10px] text-gray-500 font-mono tabular-nums">${Number(s.price).toFixed(4)}</span>
              </div>
              
              <div className="flex justify-between items-end">
                <p className="text-[9px] text-gray-500 line-clamp-1 w-3/4">{s.message}</p>
                <div className="text-[9px] font-bold text-green-600 font-mono">{Math.round(s.confidence)}%</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT: THE SCOPE (Chart + Action) */}
      <div className="w-full md:w-2/3 flex flex-col gap-2 h-full bg-[#0a0a0a] border border-gray-800 rounded-lg overflow-hidden relative">
        {selectedSignal ? (
          <>
            {/* Chart Overlay Header */}
            <div className="absolute top-0 left-0 right-0 z-10 bg-[#0a0a0a]/80 backdrop-blur-sm border-b border-gray-800 p-3 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold text-white font-mono">{selectedSignal.symbol}/USD</span>
                <span className={`text-[10px] px-2 py-0.5 rounded border ${
                  selectedSignal.badge.includes('RISK') || selectedSignal.badge === 'DEGEN' ? 'bg-orange-900/20 text-orange-400 border-orange-900' : 
                  selectedSignal.badge.includes('VERIFIED') ? 'bg-blue-900/20 text-blue-400 border-blue-900' :
                  'bg-green-900/20 text-green-400 border-green-900'
                }`}>
                  {selectedSignal.badge}
                </span>
              </div>
              <button 
                onClick={() => onTrade(selectedSignal.mint)}
                className="bg-green-600 hover:bg-green-500 text-black font-bold text-xs px-6 py-2 rounded shadow-[0_0_15px_rgba(34,197,94,0.4)] flex items-center gap-2 transition-transform hover:scale-105"
              >
                <Zap size={14} className="fill-black" /> QUICK TRADE
              </button>
            </div>

            {/* The Chart */}
            <iframe 
              src={`https://birdeye.so/tv-widget/${selectedSignal.mint}?chain=solana&viewMode=pair&chartInterval=15&chartType=CANDLE&chartTimezone=America%2FNew_York&chartLeftToolbar=show&theme=dark`} 
              className="w-full h-full border-none"
            />
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-600 font-mono text-xs">
            SELECT A TARGET TO INITIALIZE SCOPE
          </div>
        )}
      </div>

    </div>
  );
};

export default AlphaRadar;
