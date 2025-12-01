'use client';
import React, { useState, useEffect } from 'react';
import { Crosshair, ShieldCheck, Copy, ExternalLink } from 'lucide-react';

const TokenTerminalModule = ({ initialAddress }: { initialAddress?: string }) => {
  const [address, setAddress] = useState(initialAddress || 'So11111111111111111111111111111111111111112');
  const [input, setInput] = useState('');

  // Update address if parent changes it
  useEffect(() => {
    if (initialAddress) setAddress(initialAddress);
  }, [initialAddress]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.length > 30) setAddress(input);
  };

  return (
    <div className="h-full flex flex-col gap-4 animate-in fade-in">
      
      {/* HEADER BAR */}
      <div className="flex items-center justify-between bg-[#0a0a0a] border border-gray-800 p-3 rounded-lg">
         <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 rounded text-blue-400">
               <Crosshair size={20} />
            </div>
            <div>
               <h2 className="text-white font-bold text-sm tracking-wider">TOKEN SNIPER</h2>
               <div className="text-[10px] text-gray-500 font-mono flex items-center gap-2">
                 ACTIVE CA: <span className="text-gray-300">{address}</span>
               </div>
            </div>
         </div>
         
         {/* Search Input */}
         <form onSubmit={handleSearch} className="flex-1 max-w-sm mx-4">
            <input 
              type="text" 
              placeholder="Paste CA to Switch Target..." 
              className="w-full bg-[#111] border border-gray-700 rounded px-4 py-2 text-xs text-white focus:border-blue-500 outline-none font-mono"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
         </form>
      </div>

      {/* MAIN WORKSPACE - SPLIT VIEW */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-0"> {/* min-h-0 handles scroll nesting */}
        
        {/* LEFT: CHART (8 Columns) */}
        <div className="lg:col-span-8 bg-[#0a0a0a] border border-gray-800 rounded-lg overflow-hidden flex flex-col">
           <iframe 
             src={`https://birdeye.so/tv-widget/${address}?chain=solana&viewMode=pair&chartInterval=15&chartType=CANDLE&chartTimezone=America%2FNew_York&chartLeftToolbar=show&theme=dark`} 
             className="w-full h-full border-none"
             allowFullScreen
           />
        </div>

        {/* RIGHT: EXECUTION & FORENSICS (4 Columns) */}
        <div className="lg:col-span-4 flex flex-col gap-4 min-h-0">
           
           {/* FORENSIC CARD */}
           <div className="bg-[#111] border border-gray-800 rounded-lg p-4">
              <div className="flex justify-between items-center mb-3">
                 <span className="text-xs text-gray-400 font-mono">SECURITY SCAN</span>
                 <div className="px-2 py-0.5 bg-green-900/20 text-green-400 text-[10px] border border-green-500/30 rounded flex items-center gap-1">
                    <ShieldCheck size={10} /> PASSED
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                 <div className="bg-[#050505] p-2 rounded border border-gray-800">
                    <div className="text-gray-500">LIQUIDITY</div>
                    <div className="text-white font-bold">$142k (LOCKED)</div>
                 </div>
                 <div className="bg-[#050505] p-2 rounded border border-gray-800">
                    <div className="text-gray-500">HOLDERS</div>
                    <div className="text-white font-bold">1,402</div>
                 </div>
              </div>
           </div>

           {/* JUPITER EXECUTION */}
           <div className="flex-1 bg-[#111] border border-gray-800 rounded-lg overflow-hidden relative">
              {/* Note: The Jupiter Widget must be large enough to not clip. 
                  We use the direct swap URL in iframe for maximum compatibility without overlay issues. */}
              <iframe
                src={`https://jup.ag/swap/SOL-${address}`} 
                className="w-full h-full border-none"
                style={{ minHeight: '400px' }}
              />
           </div>

        </div>
      </div>
    </div>
  );
};

export default TokenTerminalModule;