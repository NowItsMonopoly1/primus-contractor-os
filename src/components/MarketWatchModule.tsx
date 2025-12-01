'use client';
import React, { useState } from 'react';
import { Search } from 'lucide-react';

const MOCK_TOKENS = [
  { sym: 'SOL', price: 128.42, chg: 1.2 },
  { sym: 'BTC', price: 64230, chg: -0.4 },
  { sym: 'WIF', price: 2.45, chg: 12.4 },
  { sym: 'BONK', price: 0.000024, chg: -2.1 },
  { sym: 'JUP', price: 1.12, chg: 5.4 },
  { sym: 'POPCAT', price: 0.45, chg: 8.2 },
  { sym: 'DRIFT', price: 0.89, chg: 1.1 },
  { sym: 'PYTH', price: 0.42, chg: -1.2 },
  { sym: 'RENDER', price: 7.82, chg: 3.4 },
  { sym: 'HNT', price: 5.21, chg: 0.2 },
  { sym: 'CLOUD', price: 12.40, chg: 15.2 },
  { sym: 'KMNO', price: 0.12, chg: -0.5 },
];

const MarketWatchModule = ({ onSelect }: { onSelect: (ca: string) => void }) => {
  const [filter, setFilter] = useState('');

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
        <table className="w-full text-left border-collapse">
          <thead className="bg-[#0f0f0f] sticky top-0 z-10">
            <tr className="text-[9px] font-mono text-gray-600 border-b border-gray-800">
              <th className="px-2 py-1 font-normal">TICKER</th>
              <th className="px-2 py-1 text-right font-normal">PRICE</th>
              <th className="px-2 py-1 text-right font-normal">%</th>
            </tr>
          </thead>
          <tbody className="text-[10px] font-mono">
            {MOCK_TOKENS.filter(t => t.sym.toLowerCase().includes(filter.toLowerCase())).map((t, i) => (
              <tr 
                key={i} 
                onClick={() => onSelect('So11111111111111111111111111111111111111112')} 
                className="border-b border-gray-800/30 hover:bg-[#1a1a1a] cursor-pointer transition-colors group"
              >
                <td className="px-2 py-1 font-bold text-gray-400 group-hover:text-white">{t.sym}</td>
                <td className="px-2 py-1 text-right text-gray-300">${t.price}</td>
                <td className={`px-2 py-1 text-right ${t.chg >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {t.chg > 0 ? '+' : ''}{t.chg}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MarketWatchModule;