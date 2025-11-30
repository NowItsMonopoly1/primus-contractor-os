import React, { useState } from 'react';
import { ArrowUpRight, ArrowDownRight, MoreHorizontal, Database, Code, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';

interface QuantCardProps {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  confidence: number; // 0 to 100, Layer 1 verification
  source: string;     // e.g., "On-Chain RPC" or "Calculated"
  latency: string;    // e.g., "150ms"
}

const QuantMetricCard: React.FC<QuantCardProps> = ({ label, value, change, trend, confidence, source, latency }) => {
  const [showMeta, setShowMeta] = useState(false);

  // Confidence Color Logic (Layer 1: Trust)
  const confidenceColor = confidence > 98 ? 'text-green-500' : confidence > 90 ? 'text-yellow-500' : 'text-red-500';

  return (
    <div 
      className="bg-[#0f0f0f] border border-gray-800 rounded-lg hover:border-gray-600 transition-all group relative overflow-hidden"
      onMouseEnter={() => setShowMeta(true)}
      onMouseLeave={() => setShowMeta(false)}
    >
      <div className="p-4 relative z-10">
        {/* Header with Dev Tools Trigger */}
        <div className="flex justify-between items-start mb-2">
          <span className="text-gray-500 text-xs font-mono uppercase tracking-wider">{label}</span>
          <div className="flex items-center gap-2">
            
            {/* Layer 1: Confidence Indicator */}
            {showMeta && (
              <div className="flex items-center gap-1 animate-in fade-in duration-200">
                <span className={`text-[9px] font-mono ${confidenceColor}`}>
                  {confidence}% CONF
                </span>
                {confidence > 98 ? <CheckCircle2 size={10} className={confidenceColor} /> : <AlertTriangle size={10} className={confidenceColor} />}
              </div>
            )}

            {/* Trend Arrow */}
            {trend === 'up' 
              ? <ArrowUpRight size={16} className="text-green-500" />
              : <ArrowDownRight size={16} className="text-red-500" />
            }
          </div>
        </div>

        {/* Main Value */}
        <div className="text-xl font-medium text-white font-mono tracking-tight">{value}</div>
        
        {/* Change Metric */}
        <div className={`text-xs font-mono mt-1 ${trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
          {change}
        </div>

        {/* Layer 3: Developer Context (Slide up on hover) */}
        <div className={`absolute bottom-0 left-0 right-0 bg-[#151515] border-t border-gray-800 p-2 flex justify-between items-center transition-transform duration-300 ${showMeta ? 'translate-y-0' : 'translate-y-full'}`}>
          <div className="flex items-center gap-2 text-[9px] text-gray-500 font-mono">
            <span className="flex items-center gap-1"><Database size={8} /> {source}</span>
            <span className="flex items-center gap-1"><Clock size={8} /> {latency}</span>
          </div>
          <button className="text-gray-400 hover:text-green-400 transition-colors" title="Copy API Endpoint">
            <Code size={12} />
          </button>
        </div>
      </div>

      {/* Background Gradient for "Heat" */}
      <div className={`absolute inset-0 bg-gradient-to-tr ${trend === 'up' ? 'from-green-900/10' : 'from-red-900/10'} to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
    </div>
  );
};

export default QuantMetricCard;