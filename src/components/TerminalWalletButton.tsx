'use client';
import React, { useState } from 'react';
import { Wallet } from 'lucide-react';

const TerminalWalletButton = () => {
  const [connected, setConnected] = useState(false);

  return (
    <button
      onClick={() => setConnected(!connected)}
      className={`flex items-center gap-2 px-3 py-1 rounded-sm text-[10px] font-mono font-bold transition-all ${
        connected
          ? 'bg-green-500/20 text-green-400 border border-green-500/50'
          : 'bg-gray-100 hover:bg-white text-black'
      }`}
    >
      <Wallet size={10} />
      {connected ? 'CONNECTED' : 'CONNECT'}
    </button>
  );
};

export default TerminalWalletButton;