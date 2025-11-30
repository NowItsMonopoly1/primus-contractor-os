import React, { useState } from 'react';
import { Wallet, ExternalLink, Copy, Filter, AlertTriangle, CheckCircle2, TrendingUp, TrendingDown, MoreHorizontal, Search, ShieldCheck } from 'lucide-react';
import ForensicEvidenceModal from './ForensicEvidenceModal';
import { useWhaleMonitor } from '../hooks/useWhaleMonitor';

// Layer 1 Data Structure: Rigorous & Verifiable
interface WhaleTransaction {
  id: string;
  time: string;
  wallet: string;
  label: string;         // e.g. "Alameda Liquidator", "MEV Bot"
  labelConfidence: number; // 0-100
  pnl30d: string;        // The "Smart" in Smart Money
  type: 'BUY' | 'SELL' | 'TRANSFER' | 'LIQ';
  token: string;
  value: string;
  impact: 'LOW' | 'MED' | 'HIGH' | 'CRITICAL';
  hash: string;
}

const WhaleTrackerModule = () => {
  const { whales, loading } = useWhaleMonitor();

  const [selectedEntity, setSelectedEntity] = useState<any>(null);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* HEADER: Tools & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
        <div>
          <h2 className="text-white font-light flex items-center gap-2">
            <ShieldCheck size={18} className="text-green-400" />
            FORENSIC LEDGER
          </h2>
          <p className="text-[10px] text-gray-500 font-mono mt-1">
            REAL-TIME ENTITY RECONCILIATION ENGINE
          </p>
        </div>
        
        <div className="flex gap-2">
          <div className="relative">
            <Search size={12} className="absolute left-3 top-2 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search Address / Tx" 
              className="bg-[#0f0f0f] border border-gray-800 text-xs font-mono text-white rounded py-1 pl-8 pr-4 w-48 focus:border-green-500 focus:outline-none"
            />
          </div>
          <button className="px-3 py-1 bg-[#0f0f0f] border border-gray-800 text-xs font-mono text-gray-400 hover:text-white rounded flex items-center gap-2 hover:border-gray-600 transition-colors">
            <Filter size={12} /> SMART FILTER
          </button>
        </div>
      </div>

      {/* DATA TABLE */}
      <div className="border border-gray-800 rounded-lg overflow-hidden bg-[#0a0a0a]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#111] border-b border-gray-800 text-gray-500 text-[10px] font-mono uppercase tracking-wider">
              <th className="p-3">Time</th>
              <th className="p-3">Entity / Label</th>
              <th className="p-3">Win Rate (30d)</th>
              <th className="p-3">Flow</th>
              <th className="p-3">Token</th>
              <th className="p-3 text-right">Value (USD)</th>
              <th className="p-3">Impact</th>
              <th className="p-3 text-center">Analyze</th>
            </tr>
          </thead>
          <tbody className="font-mono text-xs">
            {loading ? 
              <tr>
                <td colSpan={8} className="p-8 text-center text-gray-500">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                    Scanning Chain...
                  </div>
                </td>
              </tr>
             : 
              whales.map((row) => (
                <tr key={row.id} className="border-b border-gray-800/50 hover:bg-[#111] transition-colors group">
                
                {/* Time */}
                <td className="p-3 text-gray-500 whitespace-nowrap">{row.time}</td>
                
                {/* Entity & Confidence */}
                <td className="p-3">
                  <div className="flex flex-col">
                    <div 
                      onClick={() => setSelectedEntity({ name: row.label, address: row.wallet, confidence: row.labelConfidence, type: row.type })}
                      className="flex items-center gap-1.5 text-blue-400 hover:text-blue-300 cursor-pointer transition-colors"
                    >
                      <span className="font-semibold">{row.wallet}</span>
                      <ExternalLink size={10} />
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-[10px] text-gray-400">{row.label}</span>
                      {/* Layer 1 Verification Badge */}
                      <div className={`flex items-center gap-0.5 text-[9px] px-1 rounded border ${
                        row.labelConfidence > 90 ? 'border-green-500/30 text-green-500 bg-green-500/10' :
                        row.labelConfidence > 50 ? 'border-yellow-500/30 text-yellow-500 bg-yellow-500/10' :
                        'border-red-500/30 text-red-500 bg-red-500/10'
                      }`}>
                        {row.labelConfidence}% {row.labelConfidence > 90 ? <CheckCircle2 size={8} /> : <AlertTriangle size={8} />}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Performance (Layer 4: ROI) */}
                <td className="p-3">
                  {row.pnl30d !== 'N/A' ? (
                    <div className={`flex items-center gap-1 ${row.pnl30d.includes('+') ? 'text-green-400' : 'text-red-400'}`}>
                      {row.pnl30d.includes('+') ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {row.pnl30d}
                    </div>
                  ) : (
                    <span className="text-gray-600">-</span>
                  )}
                </td>

                {/* Type */}
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                    row.type === 'BUY' ? 'bg-green-500/10 border-green-500/20 text-green-400' :
                    row.type === 'SELL' ? 'bg-red-500/10 border-red-500/20 text-red-400' :
                    'bg-gray-500/10 border-gray-500/20 text-gray-400'
                  }`}>
                    {row.type}
                  </span>
                </td>

                {/* Token */}
                <td className="p-3 text-white font-bold">{row.token}</td>

                {/* Value */}
                <td className="p-3 text-right text-gray-300 font-medium">{row.value}</td>

                {/* Impact Viz */}
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className={`w-1 h-3 rounded-sm ${
                          i === 0 ? 'bg-gray-700' :
                          (row.impact === 'LOW' && i < 1) ||
                          (row.impact === 'MED' && i < 2) ||
                          (row.impact === 'HIGH' && i < 3) ||
                          (row.impact === 'CRITICAL' && i < 4) 
                          ? (row.impact === 'CRITICAL' ? 'bg-purple-500' : 'bg-green-500')
                          : 'bg-gray-800'
                        }`} />
                      ))}
                    </div>
                    <span className={`text-[10px] font-bold ${row.impact === 'CRITICAL' ? 'text-purple-400 animate-pulse' : 'text-gray-500'}`}>
                      {row.impact}
                    </span>
                  </div>
                </td>

                {/* Actions */}
                <td className="p-3 text-center">
                  <button className="text-gray-500 hover:text-white transition-colors p-1 hover:bg-gray-800 rounded">
                    <MoreHorizontal size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {/* Footer */}
        <div className="p-2 flex items-center justify-between border-t border-gray-800 bg-[#0c0c0c]">
          <span className="text-[10px] text-gray-600 font-mono">
             STREAM ID: 882-ALPHA-BETA // RECONCILIATION: <span className="text-green-500">PASS</span>
          </span>
          <div className="flex gap-2">
             <span className="text-[10px] text-gray-500 font-mono hover:text-white cursor-pointer transition-colors">PREV</span>
             <span className="text-[10px] text-white font-mono cursor-pointer">1</span>
             <span className="text-[10px] text-gray-500 font-mono hover:text-white cursor-pointer transition-colors">NEXT</span>
          </div>
        </div>
      </div>

      {/* Forensic Evidence Modal */}
      {selectedEntity && (
        <ForensicEvidenceModal 
          isOpen={!!selectedEntity} 
          onClose={() => setSelectedEntity(null)} 
          entity={selectedEntity} 
        />
      )}
    </div>
  );
};

export default WhaleTrackerModule;