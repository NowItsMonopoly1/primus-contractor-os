'use client';
import React, { useState, useEffect } from 'react';
import { ShieldAlert, Check } from 'lucide-react';

const LegalModal = ({ onAccept }: { onAccept?: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if user already accepted
    const hasAccepted = localStorage.getItem('primus_legal_accepted_v1');
    if (!hasAccepted) setIsOpen(true);
  }, []);

  const handleAccept = () => {
    localStorage.setItem('primus_legal_accepted_v1', 'true');
    setIsOpen(false);
    if (onAccept) onAccept();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#111] border border-red-900/30 max-w-md w-full rounded-lg p-6 shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="flex items-center gap-3 text-red-500 mb-4">
          <ShieldAlert size={24} />
          <h2 className="font-mono font-bold text-lg tracking-wider">RISK DISCLOSURE</h2>
        </div>
        
        <div className="h-48 overflow-y-auto text-[10px] text-gray-400 font-mono space-y-3 mb-6 p-4 bg-black/50 rounded border border-gray-800 leading-relaxed scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-transparent">
          <p><strong className="text-gray-200">1. NO FIDUCIARY DUTY:</strong> PrimusQuant is a non-custodial analytics terminal. We do not hold funds or provide financial advice. "Alpha Signals" are probabilistic models based on public on-chain data.</p>
          <p><strong className="text-gray-200">2. TOKEN MECHANICS:</strong> The $PRIMUS buyback-and-burn mechanism is an automated treasury management strategy to reduce supply. It does not constitute a dividend, profit-share, or security. It is a utility function of the protocol.</p>
          <p><strong className="text-gray-200">3. DATA RELIABILITY:</strong> We aggregate data from third-party APIs (Jupiter, Helius, Binance). While we implement triple-layer redundancy, we cannot guarantee 100% uptime or accuracy of external feeds.</p>
          <p><strong className="text-gray-200">4. ASSUMPTION OF RISK:</strong> Crypto trading involves substantial risk of loss. By connecting your wallet, you agree to hold PrimusQuant developers harmless for any trading losses.</p>
        </div>

        <button 
          onClick={handleAccept}
          className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold font-mono rounded flex items-center justify-center gap-2 transition-all hover:scale-[1.02] shadow-[0_0_15px_rgba(220,38,38,0.4)]"
        >
          <Check size={16} /> I UNDERSTAND & ACCEPT
        </button>
      </div>
    </div>
  );
};

export default LegalModal;