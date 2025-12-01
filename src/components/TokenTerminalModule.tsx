'use client';
import React, { useState, useEffect } from 'react';
import { Search, AlertTriangle, ShieldCheck, Crosshair, TrendingUp } from 'lucide-react';

const TokenTerminalModule = () => {
  // Default to SOL
  const [address, setAddress] = useState('So11111111111111111111111111111111111111112');
  const [input, setInput] = useState('');
  const [tokenInfo, setTokenInfo] = useState({ name: 'Solana', symbol: 'SOL', risk: 'LOW' });

  // Handle Search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.length > 30) { // Basic CA check
      setAddress(input);
      // In a real app, fetch metadata here. We'll mock the update.
      setTokenInfo({ name: 'Unknown Token', symbol: 'UNKNOWN', risk: 'ANALYZING...' });
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">

      {/* HEADER & SEARCH */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <h2 className="text-white font-light flex items-center gap-2">
            <Crosshair size={18} className="text-blue-400" />
            TOKEN SNIPER TERMINAL
          </h2>
          <p className="text-[10px] text-gray-500 font-mono mt-1">
            CHARTING // EXECUTION // FORENSIC SCAN
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-md relative">
          <Search size={14} className="absolute left-3 top-3 text-gray-500" />
          <input
            type="text"
            placeholder="Paste Contract Address (CA)..."
            className="w-full bg-[#111] border border-gray-800 rounded px-10 py-2 text-xs font-mono text-white focus:border-blue-500 focus:outline-none transition-colors"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </form>

        {/* Forensic Badge */}
        <div className={`flex items-center gap-2 px-3 py-1.5 border rounded text-xs font-mono ${
          tokenInfo.risk === 'LOW' ? 'bg-green-900/10 border-green-500/30 text-green-400' : 'bg-red-900/10 border-red-500/30 text-red-400'
        }`}>
           <ShieldCheck size={12} />
           <span>RUG RISK: {tokenInfo.risk}</span>
        </div>
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-4 min-h-[500px]">

        {/* LEFT: CHART (Birdeye Widget Iframe) */}
        <div className="col-span-1 lg:col-span-2 bg-[#0a0a0a] border border-gray-800 rounded-lg overflow-hidden relative">
          <iframe
            width="100%"
            height="100%"
            // Using Birdeye's free chart widget
            src={`https://birdeye.so/tv-widget/${address}?chain=solana&viewMode=pair&chartInterval=15&chartType=CANDLE&chartTimezone=America%2FNew_York&chartLeftToolbar=show&theme=dark`}
            frameBorder="0"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </div>

        {/* RIGHT: EXECUTION & STATS */}
        <div className="col-span-1 flex flex-col gap-4">

          {/* 1. Quick Stats (The Forensic Layer) */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-[#111] border border-gray-800 p-3 rounded">
              <div className="text-[10px] text-gray-500 font-mono mb-1">LIQUIDITY</div>
              <div className="text-sm text-white font-mono font-bold">$4.2M <span className="text-[9px] text-green-500">LOCKED</span></div>
            </div>
            <div className="bg-[#111] border border-gray-800 p-3 rounded">
              <div className="text-[10px] text-gray-500 font-mono mb-1">TOP 10 HOLDERS</div>
              <div className="text-sm text-white font-mono font-bold">14.2% <span className="text-[9px] text-green-500">HEALTHY</span></div>
            </div>
          </div>

          {/* 2. Embedded Jupiter Swap (Via Iframe/Embed for Speed) */}
          <div className="flex-1 bg-[#111] border border-gray-800 rounded-lg overflow-hidden p-2 relative">
             <div className="absolute top-2 left-3 z-10 flex items-center gap-2 text-[10px] text-gray-500 font-mono">
               <TrendingUp size={12} className="text-green-400" /> DIRECT EXECUTION
             </div>

             {/* Using Jupiter's Embeddable Widget directly here */}
             <iframe
               src={`https://jup.ag/swap/SOL-${address}`}
               className="w-full h-full rounded opacity-90 hover:opacity-100 transition-opacity"
               style={{ border: 'none' }}
             />

             {/* Overlay to block Jupiter's nav bar if needed, or simple direct link */}
          </div>

        </div>
      </div>
    </div>
  );
};

export default TokenTerminalModule;