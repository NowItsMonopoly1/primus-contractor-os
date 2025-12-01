'use client';
import React, { useState, useEffect } from 'react';
import { Radio, ShieldCheck, Skull, AlertTriangle, ChevronRight, Activity } from 'lucide-react';

// Accept the Director function
const GenesisScannerModule = ({ onSelectToken }: { onSelectToken: (addr: string) => void }) => {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTokens = async () => {
      try {
        const res = await fetch('/api/scanner');
        const data = await res.json();
        if (Array.isArray(data)) {
           setEvents(data);
           setLoading(false);
        }
      } catch(e) {}
    };
    
    fetchTokens();
    const interval = setInterval(fetchTokens, 10000); // Live update every 10s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full flex flex-col bg-[#050505] animate-in fade-in border border-gray-800 rounded-lg overflow-hidden">
      
      {/* HEADER */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800 bg-[#0a0a0a]">
        <div>
          <h2 className="text-white font-light flex items-center gap-2">
            <Radio size={18} className="text-green-400 animate-pulse" />
            LIVE MARKET SCANNER
          </h2>
          <p className="text-[10px] text-gray-500 font-mono mt-1">
            SOURCE: DEXSCREENER // REAL-TIME FEED
          </p>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-gray-400 font-mono bg-[#111] px-2 py-1 rounded">
          <Activity size={12} className="text-blue-500"/> {events.length} PAIRS ACTIVE
        </div>
      </div>

      {/* SCROLLABLE TABLE CONTAINER */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-[#0a0a0a] z-10 shadow-lg">
            <tr className="text-[10px] font-mono text-gray-500 border-b border-gray-800">
              <th className="p-3">TICKER</th>
              <th className="p-3">PRICE</th>
              <th className="p-3">LIQUIDITY</th>
              <th className="p-3">VOL (24H)</th>
              <th className="p-3">AGE</th>
              <th className="p-3 text-right">RISK</th>
              <th className="p-3 text-right">ACTION</th>
            </tr>
          </thead>
          <tbody className="font-mono text-xs">
            {events.map((e, i) => (
              <tr 
                key={i} 
                className="border-b border-gray-900 hover:bg-[#111] transition-colors cursor-pointer group"
                onClick={() => onSelectToken(e.address)} // CLICK ROW TO ACTIVATE
              >
                <td className="p-3">
                  <div className="flex flex-col">
                    <span className="font-bold text-white group-hover:text-blue-400">{e.symbol}</span>
                    <span className="text-[9px] text-gray-600">{e.address.slice(0,4)}...{e.address.slice(-4)}</span>
                  </div>
                </td>
                <td className="p-3 text-white">{e.price}</td>
                <td className="p-3 text-gray-400">{e.liquidity}</td>
                <td className="p-3 text-gray-400">{e.volume}</td>
                <td className="p-3">
                   <span className={`text-[10px] px-1 py-0.5 rounded border ${e.age.includes('GENESIS') ? 'border-green-500/30 text-green-400' : 'border-gray-700 text-gray-500'}`}>
                     {e.age}
                   </span>
                </td>
                <td className="p-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    {e.risk > 80 ? <Skull size={12} className="text-red-500"/> : <ShieldCheck size={12} className="text-green-500"/>}
                    <span className={e.risk > 80 ? 'text-red-500' : 'text-green-500'}>{e.risk}/100</span>
                  </div>
                </td>
                <td className="p-3 text-right">
                   <button className="bg-blue-600 hover:bg-blue-500 text-white p-1.5 rounded transition-colors">
                     <ChevronRight size={14} />
                   </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {loading && (
          <div className="p-8 text-center text-xs text-gray-500 font-mono animate-pulse">
            ESTABLISHING UPLINK TO DEXSCREENER...
          </div>
        )}
      </div>
    </div>
  );
};

export default GenesisScannerModule;