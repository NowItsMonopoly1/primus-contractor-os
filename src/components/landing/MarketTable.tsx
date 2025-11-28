'use client';

import { ArrowRight } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

// Mock Data representing Solana Ecosystem
const MOCK_DATA = [
  { name: 'Solana', ticker: 'SOL', price: '$185.42', change: '+4.2%', revenue: '$1.2M', tvl: '$5.4B', data: [100, 105, 108, 104, 110, 115, 120] },
  { name: 'Jupiter', ticker: 'JUP', price: '$1.12', change: '+12.5%', revenue: '$450K', tvl: '$680M', data: [10, 11, 14, 13, 15, 18, 22] },
  { name: 'Jito', ticker: 'JTO', price: '$3.45', change: '-2.1%', revenue: '$890K', tvl: '$1.1B', data: [40, 39, 38, 37, 39, 36, 35] },
  { name: 'Raydium', ticker: 'RAY', price: '$2.15', change: '+8.4%', revenue: '$320K', tvl: '$950M', data: [20, 22, 21, 24, 26, 28, 30] },
  { name: 'Pyth', ticker: 'PYTH', price: '$0.45', change: '+1.2%', revenue: 'N/A', tvl: 'N/A', data: [4, 4.1, 4.2, 4.1, 4.3, 4.4, 4.5] },
];

const MiniChart = ({ data, isUp }: { data: number[], isUp: boolean }) => (
  <div className="h-[30px] w-[80px]">
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data.map((v, i) => ({ i, v }))}>
        <Area
          type="monotone"
          dataKey="v"
          stroke={isUp ? '#00E396' : '#FF4560'}
          strokeWidth={2}
          fill={isUp ? 'rgba(0, 227, 150, 0.1)' : 'rgba(255, 69, 96, 0.1)'}
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

export default function MarketTable() {
  return (
    <div className="w-full overflow-hidden rounded-lg border border-[var(--border-dim)] bg-[var(--bg-panel)] shadow-2xl">
      {/* Table Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-dim)] bg-[var(--bg-dark)]">
        <h3 className="text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wider">Market Overview (24h)</h3>
        <span className="flex h-2 w-2 relative">
           <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
           <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
        </span>
      </div>

      {/* Table Body */}
      <table className="w-full text-left text-sm">
        <thead className="bg-[#0D1117] text-[var(--text-muted)] font-mono text-xs uppercase">
          <tr>
            <th className="px-6 py-3 font-normal">Asset</th>
            <th className="px-6 py-3 font-normal text-right">Price</th>
            <th className="px-6 py-3 font-normal text-right">24h Rev</th>
            <th className="px-6 py-3 font-normal text-right hidden md:table-cell">TVL</th>
            <th className="px-6 py-3 font-normal text-right">Trend (7d)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border-dim)]">
          {MOCK_DATA.map((item) => {
            const isUp = item.change.startsWith('+');
            return (
              <tr key={item.ticker} className="hover:bg-white/5 transition-colors group cursor-pointer">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-[var(--border-dim)] flex items-center justify-center font-bold text-xs">
                      {item.ticker[0]}
                    </div>
                    <div>
                      <div className="font-bold text-white">{item.name}</div>
                      <div className="text-xs text-[var(--text-muted)] font-mono">{item.ticker}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right font-mono-numbers text-white">
                  <div>{item.price}</div>
                  <div className={isUp ? 'text-[var(--trade-up)] text-xs' : 'text-[var(--trade-down)] text-xs'}>
                    {item.change}
                  </div>
                </td>
                <td className="px-6 py-4 text-right font-mono-numbers text-white">{item.revenue}</td>
                <td className="px-6 py-4 text-right font-mono-numbers text-[var(--text-muted)] hidden md:table-cell">{item.tvl}</td>
                <td className="px-6 py-4 text-right flex justify-end">
                   <MiniChart data={item.data} isUp={isUp} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Footer CTA */}
      <div className="p-3 bg-[var(--bg-dark)] border-t border-[var(--border-dim)] text-center">
        <a href="/pro" className="text-xs text-[var(--brand-primus)] hover:underline flex items-center justify-center gap-1">
          VIEW FULL SOLANA ECOSYSTEM <ArrowRight size={12} />
        </a>
      </div>
    </div>
  );
}
