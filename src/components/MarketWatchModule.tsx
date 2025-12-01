'use client';
import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useTokenList } from '../hooks/useTokenList';

const MarketWatchModule = ({ onSelect }: { onSelect: (ca: string) => void }) => {
  const [filter, setFilter] = useState('');
  const { tokens, loading } = useTokenList();

  return (
    <div className="h-full flex flex-col bg-[#080808]">
      {/* Mini Search */}
      <div className="p-2 border-b border-gray-800 shrink-0">
        <div className="relative group">
          <Search size={10} className="absolute left-2 top-2 text-gray-600 group-focus-within:text-blue-400" />
          <input 
            type="text" 
            placeholder="FILTER TICKERS..." 
            className="w-full bg-[#111] border border-gray-800 rounded-sm py-1 pl-6 pr-2 text-[9px] font-mono text-gray-300 focus:border-blue-900 focus:outline-none transition-colors"
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
      </div>

      {/* Dense List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-800">
        {loading ? (
          <div className="flex items-center justify-center h-32 text-[10px] text-gray-600 font-mono">
            LOADING TOKENS...
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#0f0f0f] sticky top-0 z-10">
              <tr className="text-[9px] font-mono text-gray-600 border-b border-gray-800">
                <th className="px-2 py-1 font-normal">TICKER</th>
                <th className="px-2 py-1 text-right font-normal">PRICE</th>
                <th className="px-2 py-1 text-right font-normal">%</th>
              </tr>
            </thead>
            <tbody className="text-[10px] font-mono">
              {tokens.filter(t => t.symbol.toLowerCase().includes(filter.toLowerCase())).map((t, i) => (
                <tr 
                  key={i} 
                  onClick={() => onSelect(t.address)} 
                  className="border-b border-gray-800/30 hover:bg-[#1a1a1a] cursor-pointer transition-colors group"
                >
                  <td className="px-2 py-1 font-bold text-gray-400 group-hover:text-white">{t.symbol}</td>
                  <td className="px-2 py-1 text-right text-gray-300">${t.price.toFixed(4)}</td>
                  <td className={`px-2 py-1 text-right ${parseFloat(t.change) >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {parseFloat(t.change) > 0 ? '+' : ''}{t.change}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default MarketWatchModule;