'use client';
import React, { useState, useEffect } from 'react';
import { Radio, AlertTriangle, ShieldCheck, Skull, Crosshair, Copy, ExternalLink } from 'lucide-react';

const GenesisScannerModule = () => {
  // In a real app, this data comes from a WebSocket listening to Pump.fun/Raydium new pool events
  // We mock the "Forensic Data" to demonstrate the Quant Aesthetic
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    // Simulate live feed of new tokens
    const interval = setInterval(() => {
      const newEvent = generateMockEvent();
      setEvents(prev => [newEvent, ...prev].slice(0, 20)); // Keep last 20
    }, 2500); // Fast feed
    return () => clearInterval(interval);
  }, []);

  const generateMockEvent = () => {
    const risk = Math.random();
    const isRug = risk > 0.7;
    const isGem = risk < 0.1;
    const address = 'So1...' + Math.floor(Math.random()*999) + '...x' + Math.floor(Math.random()*99);

    return {
      time: new Date().toLocaleTimeString(),
      symbol: generateSymbol(),
      address: address,
      liquidity: '$' + (Math.floor(Math.random() * 50) + 1) + 'k',
      // QUANT FEATURES:
      funding: isRug ? 'TORNADO_CASH' : isGem ? 'COINBASE_KYC' : 'FRESH_WALLET',
      bundle: isRug ? 'CRITICAL (42%)' : 'LOW (2%)',
      smartMoney: isGem ? 3 : 0,
      riskScore: isRug ? 95 : isGem ? 12 : 45
    };
  };

  const generateSymbol = () => {
    const s = ['PEPE', 'DOGE', 'CAT', 'WIF', 'ELON', 'MOON', 'AI', 'GPT', 'SOL', 'CHAD', 'PUMP'];
    return s[Math.floor(Math.random() * s.length)] + Math.floor(Math.random() * 100);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // In a real app, show a toast notification here
  };

  return (
    <div className="h-full flex flex-col bg-[#050505] animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* HEADER: CYBERSECURITY VIBE */}
      <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-4">
        <div>
          <h2 className="text-white font-light flex items-center gap-2">
            <Radio size={18} className="text-orange-400 animate-pulse" />
            GENESIS EVENT SCANNER
          </h2>
          <p className="text-[10px] text-gray-500 font-mono mt-1">
            MEMPOOL MONITORING // ORIGIN ANALYSIS
          </p>
        </div>
        <div className="flex gap-2">
           <div className="px-2 py-1 bg-[#111] border border-gray-800 rounded text-[10px] text-gray-400 font-mono flex items-center gap-2">
             <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
             LISTENING: RAYDIUM + PUMP.FUN
           </div>
        </div>
      </div>

      {/* THE LOG TABLE */}
      <div className="flex-1 overflow-auto scrollbar-thin scrollbar-thumb-gray-800">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-[#050505] z-10">
            <tr className="text-[10px] font-mono text-gray-500 border-b border-gray-800">
              <th className="pb-2 pl-2">TIME</th>
              <th className="pb-2">TICKER</th>
              <th className="pb-2">DEV FUNDING (SOURCE)</th>
              <th className="pb-2">BUNDLE %</th>
              <th className="pb-2">SMART $</th>
              <th className="pb-2 text-right pr-2">RISK SCORE</th>
              <th className="pb-2 text-right pr-2">ACTION</th>
            </tr>
          </thead>
          <tbody className="font-mono text-xs">
            {events.map((e, i) => (
              <tr key={i} className="border-b border-gray-900 hover:bg-[#111] transition-colors group">
                <td className="py-2 pl-2 text-gray-600 w-20">{e.time}</td>

                {/* TICKER & CA */}
                <td className="py-2">
                  <div className="flex flex-col">
                    <span className="font-bold text-white group-hover:text-blue-400 cursor-pointer">{e.symbol}</span>
                    <span className="text-[9px] text-gray-600 flex items-center gap-1">
                      {e.address}
                    </span>
                  </div>
                </td>

                {/* FORENSIC COLUMN 1: FUNDING SOURCE */}
                <td className="py-2">
                  <span className={`px-1.5 py-0.5 rounded text-[10px] border ${
                    e.funding === 'TORNADO_CASH' ? 'border-red-500/30 text-red-500 bg-red-900/10' :
                    e.funding === 'COINBASE_KYC' ? 'border-green-500/30 text-green-500 bg-green-900/10' :
                    'border-gray-700 text-gray-400'
                  }`}>
                    {e.funding}
                  </span>
                </td>

                {/* FORENSIC COLUMN 2: BUNDLE CHECK */}
                <td className={`py-2 ${e.bundle.includes('CRITICAL') ? 'text-red-500 font-bold' : 'text-gray-400'}`}>
                  {e.bundle}
                </td>

                {/* FORENSIC COLUMN 3: SMART MONEY ENTRIES */}
                <td className="py-2">
                  {e.smartMoney > 0 ? (
                    <span className="flex items-center gap-1 text-green-400 bg-green-900/10 px-1 py-0.5 rounded border border-green-500/20">
                       <Crosshair size={10} /> {e.smartMoney} WHALES
                    </span>
                  ) : <span className="text-gray-600">-</span>}
                </td>

                {/* RISK GRADE */}
                <td className="py-2 text-right pr-2">
                  <div className="flex items-center justify-end gap-2">
                    {e.riskScore > 80 ? <Skull size={12} className="text-red-500" /> :
                     e.riskScore < 20 ? <ShieldCheck size={12} className="text-green-500" /> :
                     <AlertTriangle size={12} className="text-yellow-500" />}

                    <span className={`${
                      e.riskScore > 80 ? 'text-red-500' : e.riskScore < 20 ? 'text-green-500' : 'text-yellow-500'
                    }`}>
                      {e.riskScore}/100
                    </span>
                  </div>
                </td>

                {/* ACTION: COPY CA */}
                <td className="py-2 text-right pr-2">
                  <button
                    onClick={() => copyToClipboard(e.address)}
                    className="p-1.5 hover:bg-gray-800 rounded text-gray-400 hover:text-white transition-colors"
                    title="Copy Contract Address"
                  >
                    <Copy size={12} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {events.length === 0 && (
          <div className="h-64 flex flex-col items-center justify-center text-xs text-gray-600 font-mono">
             <Radio size={24} className="mb-2 animate-pulse text-gray-700" />
             <span>INITIALIZING MEMPOOL LISTENER...</span>
          </div>
        )}
      </div>

      <div className="mt-2 p-2 bg-blue-900/10 border border-blue-500/20 rounded text-[10px] text-blue-400 font-mono text-center">
        PRO TIP: Copy CA and switch to "TOKEN SNIPER" module for forensic deep dive.
      </div>
    </div>
  );
};

export default GenesisScannerModule;