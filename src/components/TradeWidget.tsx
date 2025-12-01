'use client';
import React, { useEffect } from 'react';
import { X, ArrowRightLeft } from 'lucide-react';

interface TradeWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  defaultOutputMint: string;
}

const TradeWidget = ({ isOpen, onClose, defaultOutputMint }: TradeWidgetProps) => {
  useEffect(() => {
    if (isOpen && (window as any).Jupiter) {
      (window as any).Jupiter.init({
        displayMode: 'modal',
        modal: true,
        endpoint: "https://api.mainnet-beta.solana.com",
        strictTokenList: false,
        formProps: {
          fixedOutputMint: true,
          initialInputMint: "So11111111111111111111111111111111111111112",
          initialOutputMint: defaultOutputMint,
        },
      });
    }
  }, [isOpen, defaultOutputMint]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#0a0a0a] border border-gray-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800 bg-[#0f0f0f]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500/10 rounded-full">
              <ArrowRightLeft size={16} className="text-green-500" />
            </div>
            <div>
              <h3 className="text-white font-mono font-bold text-sm">EXECUTE TRADE</h3>
              <p className="text-xs text-gray-500 font-mono">Powered by Jupiter</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X size={16} className="text-gray-400" />
          </button>
        </div>

        {/* Jupiter Terminal */}
        <div className="p-4">
          <div id="integrated-terminal" className="min-h-[500px] bg-black rounded-lg overflow-hidden" />
        </div>
      </div>
    </div>
  );
};

export default TradeWidget;