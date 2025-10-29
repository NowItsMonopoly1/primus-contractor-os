'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { FundingRate } from '@/src/lib/indicatorsApi';

type Props = {
  data: FundingRate[];
};

export default function FundingRatesChart({ data }: Props) {
  const chartData = data.map((fr) => ({
    name: `${fr.exchange.toUpperCase()}\n${fr.symbol}`,
    rate: fr.rate * 100, // Convert to percentage
    predictedRate: fr.predictedRate ? fr.predictedRate * 100 : undefined,
  }));

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis
            dataKey="name"
            tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 11 }}
            stroke="rgba(255,255,255,0.3)"
          />
          <YAxis
            tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }}
            stroke="rgba(255,255,255,0.3)"
            label={{ value: 'Rate (%)', angle: -90, position: 'insideLeft', fill: 'rgba(255,255,255,0.7)' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(13, 30, 23, 0.95)',
              border: '1px solid rgba(0, 255, 65, 0.3)',
              borderRadius: '4px',
            }}
            labelStyle={{ color: '#00FF41' }}
            formatter={(value: number) => [`${value.toFixed(4)}%`, 'Rate']}
          />
          <Bar dataKey="rate" radius={[4, 4, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.rate > 0 ? '#00FF41' : entry.rate < 0 ? '#FF4444' : '#888888'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
