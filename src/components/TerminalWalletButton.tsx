'use client';
import React, { useState } from 'react';
import { Wallet, LogOut, Copy, ShieldCheck, ChevronDown } from 'lucide-react';

const TerminalWalletButton = () => {
  const [connected, setConnected] = useState(false);
  const [balance, setBalance] = useState<string>('0.00');
  const [address, setAddress] = useState<string>('');

  // Mock connection - in prod replace with useWallet() from @solana/wallet-adapter-react
  const connect = () => {
    setConnected(true);
    setAddress('9xQe...jk2P');
    setBalance('142.50');
  };

  if (!connected) {
    return (
      <button 
        onClick={connect}
        className="flex items-center gap-2 bg-[#111] hover:bg-[#222] border border-gray-800 text-gray-400 hover:text-white px-4 py-1.5 rounded-sm transition-all font-mono text-[10px] font-bold tracking-wider uppercase group"
      >
        <Wallet size={12} className="group-hover:text-green-400 transition-colors" />
        <span>Connect System</span>
      </button>
    );
  }

  return (
    <div className="group relative z-50">
      <button className="flex items-center gap-3 bg-[#0a0a0a] border border-green-900/30 hover:border-green-500/50 rounded-sm px-3 py-1.5 transition-all">
        <div className="flex flex-col items-end leading-none">
          <span className="text-[10px] text-green-400 font-mono font-bold">{balance} SOL</span>
          <span className="text-[8px] text-gray-600 font-mono tracking-tighter flex items-center gap-1">
            {address} <ShieldCheck size={8} />
          </span>
        </div>
        <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_lime] animate-pulse"></div>
      </button>

      {/* Dropdown Menu */}
      <div className="absolute top-full right-0 mt-1 w-48 bg-[#0a0a0a] border border-gray-800 rounded-sm shadow-2xl opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity">
        <div className="p-2 border-b border-gray-800 bg-[#0f0f0f]">
          <div className="text-[9px] text-gray-500 font-mono mb-1">NETWORK STATUS</div>
          <div className="text-[10px] text-green-500 font-mono flex items-center gap-1">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div> Turbo-RPC (Active)
          </div>
        </div>
        <button className="w-full text-left px-3 py-2 text-[10px] text-gray-400 font-mono hover:bg-[#111] hover:text-white flex items-center gap-2 transition-colors">
          <Copy size={10} /> COPY ADDRESS
        </button>
        <button 
          onClick={() => setConnected(false)}
          className="w-full text-left px-3 py-2 text-[10px] text-red-400 font-mono hover:bg-red-900/10 flex items-center gap-2 transition-colors border-t border-gray-800"
        >
          <LogOut size={10} /> DISCONNECT SESSION
        </button>
      </div>
    </div>
  );
};

export default TerminalWalletButton;