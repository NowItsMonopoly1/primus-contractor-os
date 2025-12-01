'use client';
import React, { useState } from 'react';
import { LayoutGrid } from 'lucide-react';
import SignalStreamModule from './SignalStreamModule'; // <--- NEW CORE
import SystemStatus from './SystemStatus';
import BurnStats from './BurnStats';
import TerminalWalletButton from './TerminalWalletButton';
import TradeWidget from './TradeWidget'; // Your existing widget

const PrimusQuantTerminal = () => {
  const [tradeOpen, setTradeOpen] = useState(false);
  const [selectedToken, setSelectedToken] = useState('So11111111111111111111111111111111111111112');

  const handleTrade = (mint: string) => {
    setSelectedToken(mint);
    setTradeOpen(true);
  };

  return (
    <div className="h-screen bg-[#050505] text-gray-300 font-sans flex flex-col overflow-hidden selection:bg-green-900/50">

      {/* 1. HEADER: CLEAN & REVENUE FOCUSED */}
      <header className="h-14 border-b border-gray-800 bg-[#080808] flex items-center px-6 justify-between shrink-0 z-20 shadow-xl">
        <div className="flex items-center gap-4">
           <div className="w-8 h-8 bg-green-500/10 border border-green-500 rounded-lg flex items-center justify-center">
             <LayoutGrid className="text-green-500" size={18} />
           </div>
           <div>
             <h1 className="font-mono font-bold text-gray-100 tracking-widest text-lg leading-none">
               PRIMUS<span className="text-green-500">STREAM</span>
             </h1>
             <span className="text-[9px] text-gray-500 font-mono tracking-widest uppercase">
               Institutional Signal Feed
             </span>
           </div>
        </div>

        {/* CENTER: THE BURN REACTOR (Social Proof) */}
        <div className="hidden md:block">
           <BurnStats />
        </div>

        {/* RIGHT: SYSTEM ACCESS */}
        <div>
           <TerminalWalletButton />
        </div>
      </header>

      {/* 2. THE STREAM (Center Stage) */}
      <div className="flex-1 max-w-4xl mx-auto w-full p-4 md:p-6 min-h-0 flex flex-col">
         {/* This is the Money Printer */}
         <div className="flex-1 border border-gray-800 rounded-xl overflow-hidden shadow-2xl bg-[#0a0a0a]">
            <SignalStreamModule onTrade={handleTrade} />
         </div>
      </div>

      {/* 3. FOOTER */}
      <div className="shrink-0">
         <SystemStatus />
      </div>

      {/* 4. EXECUTION LAYER (Modal) */}
      <TradeWidget
        isOpen={tradeOpen}
        onClose={() => setTradeOpen(false)}
        defaultOutputMint={selectedToken}
      />

    </div>
  );
};

export default PrimusQuantTerminal;