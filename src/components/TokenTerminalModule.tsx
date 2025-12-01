'use client';
import React, { useState, useEffect } from 'react';
import { Search, ExternalLink, Activity, ArrowRightLeft } from 'lucide-react';

const TokenTerminalModule = ({ initialAddress }: { initialAddress?: string }) => {
  const [address, setAddress] = useState(initialAddress || 'So11111111111111111111111111111111111111112');
  const [input, setInput] = useState('');

  // Sync parent state changes
  useEffect(() => {
    if (initialAddress) setAddress(initialAddress);
  }, [initialAddress]);

  // Initialize Jupiter Integrated Terminal
  useEffect(() => {
    const initJupiter = () => {
      if ((window as any).Jupiter) {
        (window as any).Jupiter.init({
          displayMode: 'integrated',
          integratedTargetId: 'integrated-terminal',
          endpoint: "https://api.mainnet-beta.solana.com",
          strictTokenList: false,
          formProps: {
            fixedOutputMint: true,
            initialInputMint: "So11111111111111111111111111111111111111112",
            initialOutputMint: address, // Auto-load the chart token
          },
        });
      }
    };

    // Load script if not present
    if (!document.getElementById('jupiter-script')) {
      const script = document.createElement('script');
      script.id = 'jupiter-script';
      script.src = "https://terminal.jup.ag/main-v3.js";
      script.onload = initJupiter;
      document.head.appendChild(script);
    } else {
      // Re-init if script exists (when switching tokens)
      initJupiter();
    }
  }, [address]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.length > 30) setAddress(input);
  };

  return (
    <div className="h-full flex flex-col gap-2 bg-[#050505]">
      
      {/* 1. COMMAND BAR */}
      <div className="flex items-center justify-between bg-[#0a0a0a] border border-gray-800 p-2 rounded-sm shrink-0">
         <form onSubmit={handleSearch} className="flex-1 max-w-lg relative">
            <Search size={12} className="absolute left-3 top-2.5 text-gray-500" />
            <input 
              type="text" 
              placeholder="PASTE CONTRACT ADDRESS (CA)..." 
              className="w-full bg-[#111] border border-gray-700 rounded-sm pl-9 pr-4 py-1.5 text-[10px] text-white focus:border-green-500 outline-none font-mono tracking-wide placeholder:text-gray-600"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
         </form>
         <div className="flex gap-2">
             <a 
               href={`https://solscan.io/token/${address}`} 
               target="_blank"
               className="px-3 py-1.5 bg-[#111] border border-gray-800 text-[10px] text-gray-400 font-mono hover:text-white flex items-center gap-2 hover:border-gray-600 transition-colors"
             >
               SOLSCAN <ExternalLink size={10} />
             </a>
         </div>
      </div>

      {/* 2. THE SPLIT VIEW (Embeds) */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-2 min-h-0">
        
        {/* LEFT: CHART (Birdeye Embed) */}
        <div className="col-span-12 lg:col-span-8 bg-[#0a0a0a] border border-gray-800 rounded-sm overflow-hidden relative group">
           <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-[9px] bg-black/50 text-gray-400 px-2 py-1 rounded font-mono">BIRDEYE PROVIDER</span>
           </div>
           <iframe 
             src={`https://birdeye.so/tv-widget/${address}?chain=solana&viewMode=pair&chartInterval=15&chartType=CANDLE&chartTimezone=America%2FNew_York&chartLeftToolbar=show&theme=dark`} 
             className="w-full h-full border-none"
             allowFullScreen
           />
        </div>

        {/* RIGHT: EXECUTION (Jupiter Integrated) */}
        <div className="col-span-12 lg:col-span-4 bg-[#0a0a0a] border border-gray-800 rounded-sm overflow-hidden flex flex-col">
           {/* Header */}
           <div className="p-2 border-b border-gray-800 bg-[#0f0f0f] flex justify-between items-center shrink-0">
             <span className="text-[10px] font-mono font-bold text-green-400 flex items-center gap-1">
               <Activity size={10} /> DIRECT EXECUTION
             </span>
             <span className="text-[9px] text-gray-600 font-mono flex items-center gap-1">
                POWERED BY JUPITER <ArrowRightLeft size={8}/>
             </span>
           </div>
           
           {/* The Swap UI Container */}
           <div className="flex-1 relative bg-black">
             {/* Jupiter script targets this ID */}
             <div id="integrated-terminal" className="w-full h-full min-h-[400px]" />
           </div>
        </div>
      </div>
    </div>
  );
};

export default TokenTerminalModule;