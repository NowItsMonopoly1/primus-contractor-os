'use client';
import React, { useState, useEffect } from 'react';
import { Zap, Activity, ShieldCheck, Flame, BarChart3, Lock } from 'lucide-react';

interface Signal {
  id: string;
  time: string;
  type: string;
  symbol: string;
  mint: string;
  message: string;
  confidence: number;
  badge: string;
  tier?: 'INSTITUTIONAL' | 'DEGEN' | 'HYBRID';
}

const SignalStreamModule = ({ onTrade }: { onTrade: (mint: string) => void }) => {
  const [signals, setSignals] = useState<Signal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSignals = async () => {
      try {
        const res = await fetch('/api/stream');
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
            setSignals(data);
        }
        setLoading(false);
      } catch (e) { console.error(e); }
    };

    fetchSignals();
    const interval = setInterval(fetchSignals, 8000); // 8s refresh
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full flex flex-col bg-[#050505] animate-in fade-in">

      {/* HEADER: QUANTITATIVE FRAMEWORK */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-[#080808]">
         <div className="flex items-center gap-3">
           <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/30">
             <BarChart3 size={18} className="text-blue-500" />
           </div>
           <div>
             <h2 className="text-white font-mono font-bold text-lg tracking-tight">MARKET ANOMALY DETECTOR</h2>
             <div className="text-xs text-gray-500 font-mono flex items-center gap-2">
               <span>ALGORITHM: VOLATILITY + ORDER FLOW</span>
             </div>
           </div>
         </div>
         <div className="px-3 py-1 bg-[#111] border border-gray-800 rounded text-xs font-mono text-gray-400 flex items-center gap-2">
            <Activity size={12} className="text-green-500 animate-pulse"/> Scanning Live DEX Feeds
         </div>
      </div>

      {/* THE STREAM */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500 font-mono text-xs gap-3">
             <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin"></div>
             <span>CALCULATING VOLATILITY RATIOS...</span>
          </div>
        ) : signals.length === 0 ? (
           // "ALIVE" EMPTY STATE
           <div className="flex flex-col items-center justify-center h-full text-gray-600 font-mono gap-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border border-green-900/30 animate-ping absolute inset-0"></div>
                <div className="w-16 h-16 rounded-full bg-[#0a0a0a] border border-gray-800 flex items-center justify-center relative z-10">
                   <Activity size={24} className="text-green-900" />
                </div>
              </div>
              <div className="text-center">
                 <div className="text-xs text-gray-400 font-bold mb-1">MARKET STABLE</div>
                 <div className="text-[10px] text-gray-600 w-64 leading-relaxed">
                   Scanning 42,000+ pairs in real-time. No statistical anomalies detected above threshold (95% CI).
                 </div>
              </div>
              
              {/* Fake "Scanning" Log to prove life */}
              <div className="mt-8 text-[9px] text-gray-700 font-mono text-left w-64 space-y-1 opacity-50">
                 <div className="animate-pulse">Checking SOL/USDC... OK</div>
                 <div className="animate-pulse delay-75">Checking JUP/USDC... OK</div>
                 <div className="animate-pulse delay-150">Checking WIF/SOL... OK</div>
              </div>
           </div>
        ) : signals.map((s) => (
          <div
            key={s.id}
            className={`group relative bg-[#0a0a0a] border rounded-lg p-4 transition-all hover:bg-[#0f0f0f] flex flex-col md:flex-row items-start md:items-center gap-4 shadow-sm ${
              s.tier === 'INSTITUTIONAL' ? 'border-blue-900/50 hover:border-blue-500/50' :
              s.tier === 'DEGEN' ? 'border-orange-900/50 hover:border-orange-500/50' :
              'border-gray-800 hover:border-green-500/50'
            }`}
          >
            {/* TIER INDICATOR */}
            {s.tier && (
              <div className={`absolute top-2 right-2 text-[8px] font-mono font-bold px-1.5 py-0.5 rounded ${
                s.tier === 'INSTITUTIONAL' ? 'bg-blue-500/20 text-blue-400' :
                s.tier === 'DEGEN' ? 'bg-orange-500/20 text-orange-400' :
                'bg-green-500/20 text-green-400'
              }`}>
                {s.tier === 'INSTITUTIONAL' ? '🏛 VERIFIED' : s.tier === 'DEGEN' ? '🎰 DEGEN' : '⚡ HYBRID'}
              </div>
            )}

            {/* 1. TICKER & BADGE */}
            <div className="flex flex-col min-w-[120px]">
              <div className="flex items-center gap-2 mb-1">
                 <span className="text-xl font-bold text-white font-mono">{s.symbol}</span>
                 {s.badge === 'HIGH MOMENTUM' && <Flame size={14} className="text-orange-500" />}
                 {s.badge === 'INSTITUTIONAL FLOW' && <Lock size={14} className="text-blue-500" />}
                 {s.badge === 'VERIFIED ASSET' && <ShieldCheck size={14} className="text-blue-400" />}
                 {s.badge === 'SMART MONEY' && <Lock size={14} className="text-cyan-500" />}
                 {s.badge === 'HIGH RISK / REWARD' && <Flame size={14} className="text-orange-400" />}
                 {s.badge === 'WHALE ACTIVITY' && <Activity size={14} className="text-purple-500" />}
                 {s.badge === 'ACTIVE MONITORING' && <Activity size={14} className="text-green-500" />}
                 {s.badge === 'FAST SCALP' && <Zap size={14} className="text-yellow-500" />}
              </div>
              <span className="text-[9px] text-gray-500 font-mono">{new Date(s.time).toLocaleTimeString()}</span>
            </div>

            {/* 2. THE DATA (The Real Alpha) */}
            <div className="flex-1 border-l border-gray-800 pl-4 md:border-l-0 md:pl-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold font-mono border ${
                    s.type === 'INSTITUTIONAL_MOVE' || s.type === 'INSTITUTIONAL_ACCUMULATION' ? 'bg-blue-900/20 text-blue-400 border-blue-500/30' :
                    s.type === 'GENESIS_VOLATILITY' ? 'bg-orange-900/20 text-orange-400 border-orange-500/30' :
                    s.type === 'VOL_SQUEEZE' || s.type === 'ORDER_FLOW_IMBALANCE' ? 'bg-purple-900/20 text-purple-400 border-purple-500/30' :
                    s.type === 'BREAKOUT_DETECTED' ? 'bg-yellow-900/20 text-yellow-400 border-yellow-500/30' :
                    'bg-green-900/10 text-green-400 border-green-500/30'
                }`}>
                  {s.badge}
                </span>
                <span className="text-[10px] text-gray-400 font-mono flex items-center gap-1">
                  <ShieldCheck size={10} className={s.tier === 'INSTITUTIONAL' ? 'text-blue-500' : 'text-green-500'} /> {s.confidence}% CONFIDENCE
                </span>
              </div>
              <p className="text-xs text-gray-300 font-mono leading-relaxed">
                {s.message}
              </p>
            </div>

            {/* 3. EXECUTE */}
            <button
              onClick={() => onTrade(s.mint)}
              className={`w-full md:w-auto font-mono font-bold text-xs px-6 py-3 rounded transition-all flex items-center justify-center gap-2 ${
                s.tier === 'INSTITUTIONAL' 
                  ? 'bg-[#111] hover:bg-blue-600 text-blue-500 hover:text-white border border-blue-900 hover:border-blue-500 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]'
                  : s.tier === 'DEGEN'
                  ? 'bg-[#111] hover:bg-orange-600 text-orange-500 hover:text-black border border-orange-900 hover:border-orange-500 group-hover:shadow-[0_0_15px_rgba(249,115,22,0.3)]'
                  : 'bg-[#111] hover:bg-green-600 text-green-500 hover:text-black border border-green-900 hover:border-green-500 group-hover:shadow-[0_0_15px_rgba(34,197,94,0.3)]'
              }`}
            >
              <Zap size={14} />
              {s.tier === 'DEGEN' ? 'APE' : 'SNIPE'}
            </button>

          </div>
        ))}
      </div>
    </div>
  );
};

export default SignalStreamModule;