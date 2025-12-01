'use client';
import React, { useState, useEffect } from 'react';
import { Zap, Crosshair, ShieldCheck, Activity, ChevronRight } from 'lucide-react';
import { GlassCard } from './GlassCard';

interface Signal {
  id: string;
  time: string;
  type: string;
  symbol: string;
  mint: string;
  message: string;
  confidence: number;
}

const SignalStreamModule = ({ onTrade }: { onTrade: (mint: string) => void }) => {
  const [signals, setSignals] = useState<Signal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSignals = async () => {
      try {
        const res = await fetch('/api/stream');
        const data = await res.json();
        setSignals(data);
        setLoading(false);
      } catch (e) { console.error(e); }
    };

    fetchSignals();
    const interval = setInterval(fetchSignals, 5000); // Live feed
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full flex flex-col bg-[#050505] animate-in fade-in">

      {/* HEADER */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-[#080808]">
         <div className="flex items-center gap-3">
           <div className="p-2 bg-green-500/10 rounded-full animate-pulse">
             <Activity size={18} className="text-green-500" />
           </div>
           <div>
             <h2 className="text-white font-mono font-bold text-lg tracking-tight">ALPHA STREAM</h2>
             <div className="text-xs text-gray-500 font-mono flex items-center gap-2">
               <span>LIVE INTELLIGENCE FEED</span>
               <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
               <span>VERIFIED SOURCES ONLY</span>
             </div>
           </div>
         </div>
         <div className="px-3 py-1 bg-[#111] border border-gray-800 rounded text-xs font-mono text-gray-400">
            Scanning 42,301 Pairs...
         </div>
      </div>

      {/* THE FEED */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {loading ? (
          <div className="text-center text-gray-500 font-mono text-sm py-10 animate-pulse">ESTABLISHING UPLINK...</div>
        ) : signals.map((s) => (
          <div
            key={s.id}
            className="group relative bg-[#0a0a0a] border border-gray-800 hover:border-green-500/50 rounded-lg p-4 transition-all hover:bg-[#0f0f0f] hover:shadow-[0_0_20px_rgba(34,197,94,0.1)] flex flex-col md:flex-row items-start md:items-center gap-4"
          >

            {/* 1. TIME & TICKER */}
            <div className="flex flex-col min-w-[100px]">
              <span className="text-[10px] text-gray-500 font-mono mb-1">{new Date(s.time).toLocaleTimeString()}</span>
              <span className="text-xl font-bold text-white font-mono tracking-tighter group-hover:text-green-400 transition-colors">
                {s.symbol}
              </span>
            </div>

            {/* 2. THE NARRATIVE (The Alpha) */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold font-mono ${
                  s.type === 'WHALE_ACCUMULATION' ? 'bg-blue-900/20 text-blue-400 border border-blue-500/30' : 'bg-orange-900/20 text-orange-400 border border-orange-500/30'
                }`}>
                  {s.type.replace('_', ' ')}
                </span>
                <span className="text-[10px] text-green-500 font-mono flex items-center gap-1">
                  <ShieldCheck size={10} /> {s.confidence}% CONFIDENCE
                </span>
              </div>
              <p className="text-sm text-gray-300 font-sans leading-snug">
                {s.message}
              </p>
            </div>

            {/* 3. THE ACTION (The Revenue Button) */}
            <button
              onClick={() => onTrade(s.mint)}
              className="w-full md:w-auto bg-[#111] hover:bg-green-600 text-green-500 hover:text-black border border-green-900 hover:border-green-500 font-mono font-bold text-xs px-6 py-3 rounded transition-all flex items-center justify-center gap-2 shadow-lg group-hover:scale-105"
            >
              <Zap size={14} />
              QUICK BUY
            </button>

          </div>
        ))}
      </div>
    </div>
  );
};

export default SignalStreamModule;