import React from 'react';
import { ShieldCheck, X, Share2, FileText, Network, Search, Link as LinkIcon, AlertTriangle, Twitter } from 'lucide-react';

interface ForensicModalProps {
  isOpen: boolean;
  onClose: () => void;
  entity: {
    name: string;
    address: string;
    confidence: number;
    type: string;
    value?: string; // Optional, if we have it
  } | null;
}

const ForensicEvidenceModal: React.FC<ForensicModalProps> = ({ isOpen, onClose, entity }) => {
  if (!isOpen || !entity) return null;

  // Viral Share Logic
  const handleShare = () => {
    const text = `🚨 FORENSIC ALERT: Institutional movement detected on @solana via @PrimusQuant\n\n🎯 Target: ${entity.name}\n⚖️ Confidence: ${entity.confidence}%\nTp: ${entity.type}\n\nVerify the truth here:`;
    const url = 'https://primus-insights.vercel.app'; // Replace with your actual domain when live
    
    // Opens Twitter compose window
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-[#0f0f0f] border border-gray-700 rounded-lg w-full max-w-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
        {/* HEADER */}
        <div className="flex justify-between items-center p-4 border-b border-gray-800 bg-[#111]">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-green-500/10 border border-green-500/30 rounded text-green-400">
               <ShieldCheck size={20} />
             </div>
             <div>
               <h3 className="text-white font-mono font-bold">VERIFIABLE TRUTH RECORD</h3>
               <p className="text-[10px] text-gray-500 font-mono">ID: {entity.address.slice(0, 8)}... // <span className="text-green-400">VERIFIED</span></p>
             </div>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* LEFT: EVIDENCE CHAIN */}
          <div className="space-y-4">
            <h4 className="text-xs text-gray-400 font-mono uppercase border-b border-gray-800 pb-2 mb-2">Attribution Evidence</h4>
            
            <div className="relative border-l border-gray-700 ml-2 space-y-6">
              
              {/* Evidence Point 1 */}
              <div className="relative pl-6">
                <div className="absolute -left-1.5 top-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0f0f0f]"></div>
                <div className="text-xs text-green-400 font-mono font-bold mb-1">CEX HOT WALLET LINK</div>
                <div className="text-[10px] text-gray-400 font-mono bg-[#1a1a1a] p-2 rounded border border-gray-800">
                  <div className="flex items-center gap-2 mb-1">
                    <LinkIcon size={10} /> 
                    <span>Direct transfer flow from known Deposit Address (Tx: 8aF2...9kL)</span>
                  </div>
                  <span className="text-gray-600">Time: 14h ago</span>
                </div>
              </div>

              {/* Evidence Point 2 */}
              <div className="relative pl-6">
                <div className="absolute -left-1.5 top-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0f0f0f]"></div>
                <div className="text-xs text-green-400 font-mono font-bold mb-1">BEHAVIORAL FINGERPRINT</div>
                <div className="text-[10px] text-gray-400 font-mono bg-[#1a1a1a] p-2 rounded border border-gray-800">
                  <div className="flex items-center gap-2 mb-1">
                    <Network size={10} /> 
                    <span>Matches Algo-Cluster #442 (High-Freq Arb). Variance &lt; 200ms.</span>
                  </div>
                  <span className="text-gray-600">Confidence: {entity.confidence}%</span>
                </div>
              </div>

               {/* Evidence Point 3 */}
               <div className="relative pl-6">
                <div className="absolute -left-1.5 top-1 w-3 h-3 bg-gray-600 rounded-full border-2 border-[#0f0f0f]"></div>
                <div className="text-xs text-gray-500 font-mono font-bold mb-1">OFF-CHAIN INTEL</div>
                <div className="text-[10px] text-gray-500 font-mono bg-[#1a1a1a] p-2 rounded border border-gray-800">
                  <div className="flex items-center gap-2 mb-1">
                    <Search size={10} /> 
                    <span>Tagged in Arkham Public Request (Unverified)</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT: CLUSTER VISUALIZATION & ACTIONS */}
          <div className="flex flex-col h-full">
            <h4 className="text-xs text-gray-400 font-mono uppercase border-b border-gray-800 pb-2 mb-2">Entity Cluster Graph</h4>
            
            {/* Mock Graph Visual */}
            <div className="flex-1 bg-[#050505] border border-gray-800 rounded mb-4 relative overflow-hidden flex items-center justify-center min-h-[150px]">
               <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
               <div className="relative z-10 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 border border-blue-500 flex items-center justify-center text-[8px] text-blue-400 font-mono animate-pulse shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                    MAIN
                  </div>
                  <div className="absolute w-24 h-[1px] bg-gray-600 rotate-45"></div>
                  <div className="absolute w-24 h-[1px] bg-gray-600 -rotate-45"></div>
                  <div className="absolute top-[-40px] right-[-40px] w-8 h-8 rounded-full bg-gray-800 border border-gray-600 flex items-center justify-center text-[6px] text-gray-500">1</div>
                  <div className="absolute bottom-[-40px] left-[-40px] w-8 h-8 rounded-full bg-gray-800 border border-gray-600 flex items-center justify-center text-[6px] text-gray-500">2</div>
               </div>
               <span className="absolute bottom-2 right-2 text-[9px] text-gray-600 font-mono">CLUSTER SIZE: 42 WALLETS</span>
            </div>

            {/* Actions: THE CAPITAL MAGNET */}
            <div className="grid grid-cols-2 gap-3 mt-auto">
               <button className="flex items-center justify-center gap-2 py-2 bg-[#1a1a1a] hover:bg-white hover:text-black border border-gray-700 rounded text-xs font-mono transition-all text-gray-300">
                 <FileText size={14} /> DOWNLOAD PDF
               </button>
               
               {/* THE VIRAL BUTTON */}
               <button 
                 onClick={handleShare}
                 className="flex items-center justify-center gap-2 py-2 bg-[#1DA1F2] hover:bg-[#1a91da] text-white font-bold rounded text-xs font-mono transition-all shadow-[0_0_15px_rgba(29,161,242,0.3)]"
               >
                 <Twitter size={14} /> SHARE INTEL
               </button>
            </div>
          </div>

        </div>

        {/* FOOTER */}
        <div className="p-3 bg-red-900/10 border-t border-red-900/30 text-center">
          <p className="text-[10px] text-red-400 font-mono flex items-center justify-center gap-2">
            <AlertTriangle size={12} /> 
            LEGAL DISCLAIMER: This data is probabilistic forensic evidence, not absolute proof of identity.
          </p>
        </div>

      </div>
    </div>
  );
};

export default ForensicEvidenceModal;